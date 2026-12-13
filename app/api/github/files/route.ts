import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

interface GitHubContentItem {
  name: string;
  type: "file" | "dir";
  size: number;
  path: string;
  content?: string;
}

const REPO_NAME_REGEX = /^[a-zA-Z0-9._-]{1,100}$/;

function sanitizeGitHubPath(rawPath: string): string | null {
  const trimmed = rawPath.trim().replace(/^\/+|\/+$/g, "");
  if (!trimmed) return "";
  if (trimmed.includes("..") || /[?#\\\0]/.test(trimmed)) return null;
  const segments = trimmed.split("/").filter(Boolean);
  if (segments.some((seg) => seg === "." || seg === "..")) return null;
  return segments.map((seg) => encodeURIComponent(seg)).join("/");
}

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const rawRepo = (searchParams.get("repo") || "chirayu_portfolio_os").trim();
    if (!REPO_NAME_REGEX.test(rawRepo)) {
      return NextResponse.json({ error: "Invalid repository name" }, { status: 400 });
    }

    const rawPath = searchParams.get("path") || "";
    const rawFile = searchParams.get("file");

    const safePath = sanitizeGitHubPath(rawPath);
    if (safePath === null) {
      return NextResponse.json({ error: "Invalid path" }, { status: 400 });
    }

    const safeFile = rawFile ? sanitizeGitHubPath(rawFile) : null;
    if (rawFile && (!safeFile || safeFile === "")) {
      return NextResponse.json({ error: "Invalid file path" }, { status: 400 });
    }

    const repo = encodeURIComponent(rawRepo);
    const path = rawPath.trim();

    const token = process.env.GITHUB_TOKEN;
    const headers: Record<string, string> = {
      Accept: "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28",
      "User-Agent": "ChirayuOS-Portfolio",
    };
    if (token) headers["Authorization"] = `Bearer ${token}`;

    // Fetch single file content
    if (safeFile) {
      const fileRes = await fetch(
        `https://api.github.com/repos/chirayumishra24/${repo}/contents/${safeFile}`,
        { headers, next: { revalidate: 600 } }
      );

      if (!fileRes.ok) {
        return NextResponse.json({ error: "File not found" }, { status: 404 });
      }

      const fileData = await fileRes.json() as GitHubContentItem;

      // Decode base64 content
      let content = "";
      if (fileData.content) {
        content = Buffer.from(fileData.content, "base64").toString("utf-8");
      }

      // Detect language from extension
      const ext = fileData.name.split(".").pop()?.toLowerCase() || "";
      const langMap: Record<string, string> = {
        ts: "TypeScript", tsx: "TypeScript", js: "JavaScript", jsx: "JavaScript",
        css: "CSS", html: "HTML", json: "JSON", md: "Markdown",
        py: "Python", rs: "Rust", go: "Go", yaml: "YAML", yml: "YAML",
        toml: "TOML", sql: "SQL", sh: "Shell", prisma: "Prisma",
        gitignore: "Git", env: "Env", lock: "Lock",
      };

      return NextResponse.json({
        name: fileData.name,
        path: fileData.path,
        size: fileData.size,
        content,
        language: langMap[ext] || "Text",
      });
    }

    // Fetch directory listing
    const contentsUrl = safePath
      ? `https://api.github.com/repos/chirayumishra24/${repo}/contents/${safePath}`
      : `https://api.github.com/repos/chirayumishra24/${repo}/contents`;
    const contentsRes = await fetch(
      contentsUrl,
      { headers, next: { revalidate: 600 } }
    );

    if (!contentsRes.ok) {
      return NextResponse.json({ error: "Path not found" }, { status: 404 });
    }

    const contentsData = await contentsRes.json() as GitHubContentItem | GitHubContentItem[];

    // Handle single file response (when path points to a file, not directory)
    if (!Array.isArray(contentsData)) {
      let content = "";
      if (contentsData.content) {
        content = Buffer.from(contentsData.content, "base64").toString("utf-8");
      }
      return NextResponse.json({
        name: contentsData.name,
        path: contentsData.path,
        size: contentsData.size,
        content,
        language: "Text",
      });
    }

    // Sort: directories first, then files alphabetically
    const items = contentsData
      .map((item) => ({
        name: item.name,
        type: item.type,
        size: item.size || 0,
        path: item.path,
      }))
      .sort((a, b) => {
        if (a.type !== b.type) return a.type === "dir" ? -1 : 1;
        return a.name.localeCompare(b.name);
      });

    return NextResponse.json({ items, currentPath: path || "/" });
  } catch (error: unknown) {
    console.error("GitHub Files API error:", error);
    return NextResponse.json({ error: "Failed to fetch files" }, { status: 500 });
  }
}
