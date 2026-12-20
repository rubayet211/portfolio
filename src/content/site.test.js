import { describe, expect, it } from "vitest";
import { siteContent } from "@/content/site";

const retiredHosts = [
  "altaaqafoods.com",
  "www.altaaqafoods.com",
  "tuitionibd.com",
  "www.tuitionibd.com",
  "aroseefragnance.com",
  "www.aroseefragnance.com",
  "thinkineed.com",
  "www.thinkineed.com",
];

describe("portfolio content", () => {
  it("does not link retired or hijacked domains and enforces structured case study fields", () => {
    for (const project of siteContent.projects) {
      expect(project.slug).toBeTruthy();
      expect(project.name).toBeTruthy();
      expect(project.valueProposition).toBeTruthy();

      if (project.status === "Live") {
        expect(project.productionUrl).toMatch(/^https:\/\//);
      }

      if (project.productionUrl) {
        expect(retiredHosts).not.toContain(new URL(project.productionUrl).hostname);
      }

      if (project.media?.desktopImage) {
        expect(project.media.desktopImage.startsWith("/work/")).toBe(true);
      }
    }
  });

  it("keeps the homepage to six flagship case studies", () => {
    expect(siteContent.projects.filter((project) => project.flagship)).toHaveLength(6);
  });
});
