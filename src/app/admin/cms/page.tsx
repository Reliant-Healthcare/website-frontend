"use client";

import { FileEdit, Globe, Save, ShieldAlert, Loader2, MessageSquareQuote, Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { cmsApi } from "@/lib/api";
import { DEFAULT_TESTIMONIALS, type TestimonialItem } from "@/components/TestimonialsSection";

export default function CMSPage() {
  const queryClient = useQueryClient();
  const [activeEditor, setActiveEditor] = useState<string | null>(null);

  // Banner Form State
  const [bannerIsActive, setBannerIsActive] = useState(false);
  const [bannerText, setBannerText] = useState("");

  // Official Statement Form State
  const [statementTitle, setStatementTitle] = useState("");
  const [statementBody, setStatementBody] = useState("");

  // Testimonials Form State
  const [testimonialsActive, setTestimonialsActive] = useState(true);
  const [testimonialItems, setTestimonialItems] = useState<TestimonialItem[]>(DEFAULT_TESTIMONIALS);

  const { data: bannerData } = useQuery({
    queryKey: ["cms", "global", "banner"],
    queryFn: () => cmsApi.getSection("global", "banner"),
  });

  const { data: noticeData } = useQuery({
    queryKey: ["cms", "public", "notice-statement"],
    queryFn: () => cmsApi.getSection("public", "notice-statement"),
  });

  const { data: testimonialsData } = useQuery({
    queryKey: ["cms", "public", "testimonials"],
    queryFn: () => cmsApi.getSection("public", "testimonials"),
  });

  const saveContentMutation = useMutation({
    mutationFn: ({ page, section, data }: { page: string; section: string; data: any }) =>
      cmsApi.setSection(page, section, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ["cms", variables.page, variables.section] });
      alert("Content saved successfully!");
      setActiveEditor(null);
    },
    onError: (err: any) => alert(err.message || "Failed to save content"),
  });

  const defaultBannerText =
    "IMPORTANT: Reliant Home Health Agency Inc. is a fully accredited nursing agency. We are NOT affiliated with 'Reliant at Home Care' which recently closed operations.";
  const defaultNoticeTitle = "Official Notice of Non-Affiliation";
  const defaultNoticeBody = `It has come to our attention that an entity operating under the name "Reliant at Home Care" has recently ceased operations. Due to the similarity in names and unauthorized use of branding elements resembling ours from over a decade ago, there has been significant confusion in the community.\n\nWe are deeply sympathetic to the former employees and clients of "Reliant at Home Care" who are currently seeking missing paychecks or disruption in services due to their closure. However, because we are an entirely different corporation, we cannot process payments, retrieve records, or assist with employment matters regarding that company.`;

  const handleEditBanner = () => {
    setBannerIsActive(bannerData?.content?.isActive ?? true);
    setBannerText(bannerData?.content?.text ?? defaultBannerText);
    setActiveEditor("banner");
  };

  const handleSaveBanner = () => {
    saveContentMutation.mutate({
      page: "global",
      section: "banner",
      data: { isActive: bannerIsActive, text: bannerText },
    });
  };

  const handleEditNotice = () => {
    setStatementTitle(noticeData?.content?.title ?? defaultNoticeTitle);
    setStatementBody(noticeData?.content?.body ?? defaultNoticeBody);
    setActiveEditor("notice");
  };

  const handleSaveNotice = () => {
    saveContentMutation.mutate({
      page: "public",
      section: "notice-statement",
      data: { title: statementTitle, body: statementBody },
    });
  };

  const handleEditTestimonials = () => {
    setTestimonialsActive(testimonialsData?.content?.isActive ?? true);
    const items =
      Array.isArray(testimonialsData?.content?.items) && testimonialsData.content.items.length > 0
        ? testimonialsData.content.items
        : DEFAULT_TESTIMONIALS;
    setTestimonialItems(items);
    setActiveEditor("testimonials");
  };

  const handleSaveTestimonials = () => {
    const cleaned = testimonialItems.filter((t) => t.quote.trim() && t.author.trim());
    saveContentMutation.mutate({
      page: "public",
      section: "testimonials",
      data: { isActive: testimonialsActive, items: cleaned },
    });
  };

  const updateTestimonial = (idx: number, field: keyof TestimonialItem, value: string) => {
    setTestimonialItems((prev) =>
      prev.map((item, i) => (i === idx ? { ...item, [field]: value } : item)),
    );
  };

  const currentTestimonialsCount =
    Array.isArray(testimonialsData?.content?.items) && testimonialsData.content.items.length > 0
      ? testimonialsData.content.items.length
      : DEFAULT_TESTIMONIALS.length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Content Management</h1>
        <p className="text-muted-foreground text-sm mt-1">
          Edit the text, alerts, testimonials, and notices displayed on your public website.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-card border rounded-xl shadow-sm overflow-hidden">
            <div className="p-5 border-b flex items-center gap-3">
              <ShieldAlert className="w-5 h-5 text-destructive" />
              <h2 className="font-semibold text-lg">Global Alerts &amp; Notices</h2>
            </div>
            <div className="divide-y">
              {/* Top Banner Row */}
              <div className="p-4 flex flex-col sm:flex-row sm:items-center justify-between hover:bg-muted/30 transition-colors gap-4">
                <div>
                  <h3 className="font-bold flex items-center gap-2">
                    Top Notification Banner
                    <span
                      className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded-full ${
                        bannerData?.content?.isActive ?? true
                          ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300"
                          : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {bannerData?.content?.isActive ?? true ? "Active" : "Hidden"}
                    </span>
                  </h3>
                  <p className="text-xs text-muted-foreground mt-1 max-w-md truncate">
                    {bannerData?.content?.text || defaultBannerText}
                  </p>
                </div>
                <button
                  onClick={handleEditBanner}
                  className="px-4 py-2 border rounded-lg hover:bg-muted font-semibold text-sm transition-colors flex items-center gap-2 shrink-0 cursor-pointer"
                >
                  <FileEdit className="w-4 h-4" /> Edit
                </button>
              </div>

              {/* Notice Page Row */}
              <div className="p-4 flex flex-col sm:flex-row sm:items-center justify-between hover:bg-muted/30 transition-colors gap-4">
                <div>
                  <h3 className="font-bold flex items-center gap-2">
                    Official Statement Page (/notice)
                  </h3>
                  <p className="text-xs text-muted-foreground mt-1 max-w-md truncate">
                    {noticeData?.content?.title || defaultNoticeTitle}
                  </p>
                </div>
                <button
                  onClick={handleEditNotice}
                  className="px-4 py-2 border rounded-lg hover:bg-muted font-semibold text-sm transition-colors flex items-center gap-2 shrink-0 cursor-pointer"
                >
                  <FileEdit className="w-4 h-4" /> Edit
                </button>
              </div>
            </div>
          </div>

          {/* Homepage Sections Card */}
          <div className="bg-card border rounded-xl shadow-sm overflow-hidden">
            <div className="p-5 border-b flex items-center gap-3">
              <Globe className="w-5 h-5 text-primary" />
              <h2 className="font-semibold text-lg">Homepage Content</h2>
            </div>
            <div className="divide-y">
              <div className="p-4 flex flex-col sm:flex-row sm:items-center justify-between hover:bg-muted/30 transition-colors gap-4">
                <div>
                  <h3 className="font-bold flex items-center gap-2">
                    <MessageSquareQuote className="w-4 h-4 text-primary" />
                    Family &amp; Clinician Testimonials
                    <span
                      className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded-full ${
                        testimonialsData?.content?.isActive ?? true
                          ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300"
                          : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {testimonialsData?.content?.isActive ?? true ? "Active" : "Hidden"}
                    </span>
                  </h3>
                  <p className="text-xs text-muted-foreground mt-1">
                    {currentTestimonialsCount} reviews featured on the public homepage. Update with real client or Google reviews anytime.
                  </p>
                </div>
                <button
                  onClick={handleEditTestimonials}
                  className="px-4 py-2 border rounded-lg hover:bg-muted font-semibold text-sm transition-colors flex items-center gap-2 shrink-0 cursor-pointer"
                >
                  <FileEdit className="w-4 h-4" /> Edit Reviews
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Editor Modal for Top Banner */}
      {activeEditor === "banner" && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-card w-full max-w-xl rounded-2xl shadow-xl overflow-hidden flex flex-col max-h-[90vh] border border-border">
            <div className="p-5 border-b flex justify-between items-center bg-muted/30">
              <h2 className="font-bold text-lg">Edit Top Banner</h2>
              <button onClick={() => setActiveEditor(null)} className="text-muted-foreground hover:text-foreground">
                Cancel
              </button>
            </div>
            <div className="p-6 space-y-4 overflow-y-auto">
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  id="bannerActive"
                  checked={bannerIsActive}
                  onChange={(e) => setBannerIsActive(e.target.checked)}
                  className="w-4 h-4"
                />
                <label htmlFor="bannerActive" className="font-semibold text-sm">
                  Show banner on website
                </label>
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-semibold">Banner Text</label>
                <textarea
                  value={bannerText}
                  onChange={(e) => setBannerText(e.target.value)}
                  rows={4}
                  className="w-full border border-input bg-background rounded-lg p-3 text-sm focus:ring-2 focus:ring-primary outline-none"
                  placeholder="Enter the critical alert message..."
                />
              </div>
            </div>
            <div className="p-4 border-t bg-muted/10 flex justify-end gap-3">
              <button
                onClick={() => setActiveEditor(null)}
                className="px-4 py-2 border rounded-lg font-semibold text-sm hover:bg-muted transition-colors"
              >
                Close
              </button>
              <button
                onClick={handleSaveBanner}
                disabled={saveContentMutation.isPending}
                className="px-6 py-2 bg-primary text-primary-foreground rounded-lg font-bold text-sm hover:bg-primary/90 transition-colors flex items-center gap-2 disabled:opacity-50"
              >
                {saveContentMutation.isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Editor Modal for Official Statement */}
      {activeEditor === "notice" && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-card w-full max-w-2xl rounded-2xl shadow-xl overflow-hidden flex flex-col max-h-[90vh] border border-border">
            <div className="p-5 border-b flex justify-between items-center bg-muted/30">
              <h2 className="font-bold text-lg">Edit Official Statement (/notice)</h2>
              <button onClick={() => setActiveEditor(null)} className="text-muted-foreground hover:text-foreground">
                Cancel
              </button>
            </div>
            <div className="p-6 space-y-4 overflow-y-auto">
              <div className="space-y-1.5">
                <label className="text-sm font-semibold">Statement Title</label>
                <input
                  type="text"
                  value={statementTitle}
                  onChange={(e) => setStatementTitle(e.target.value)}
                  className="w-full border border-input bg-background rounded-lg p-3 text-sm focus:ring-2 focus:ring-primary outline-none font-bold"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-semibold">Statement Body Paragraphs</label>
                <p className="text-xs text-muted-foreground">This text will appear in the main body of the notice page.</p>
                <textarea
                  value={statementBody}
                  onChange={(e) => setStatementBody(e.target.value)}
                  rows={8}
                  className="w-full border border-input bg-background rounded-lg p-3 text-sm focus:ring-2 focus:ring-primary outline-none"
                />
              </div>
            </div>
            <div className="p-4 border-t bg-muted/10 flex justify-end gap-3">
              <button
                onClick={() => setActiveEditor(null)}
                className="px-4 py-2 border rounded-lg font-semibold text-sm hover:bg-muted transition-colors"
              >
                Close
              </button>
              <button
                onClick={handleSaveNotice}
                disabled={saveContentMutation.isPending}
                className="px-6 py-2 bg-primary text-primary-foreground rounded-lg font-bold text-sm hover:bg-primary/90 transition-colors flex items-center gap-2 disabled:opacity-50"
              >
                {saveContentMutation.isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Editor Modal for Homepage Testimonials */}
      {activeEditor === "testimonials" && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-card w-full max-w-3xl rounded-2xl shadow-xl overflow-hidden flex flex-col max-h-[90vh] border border-border">
            <div className="p-5 border-b flex justify-between items-center bg-muted/30">
              <h2 className="font-bold text-lg">Edit Homepage Testimonials</h2>
              <button onClick={() => setActiveEditor(null)} className="text-muted-foreground hover:text-foreground">
                Cancel
              </button>
            </div>
            <div className="p-6 space-y-5 overflow-y-auto">
              <div className="flex items-center justify-between gap-4">
                <label className="flex items-center gap-2.5 font-semibold text-sm cursor-pointer">
                  <input
                    type="checkbox"
                    checked={testimonialsActive}
                    onChange={(e) => setTestimonialsActive(e.target.checked)}
                    className="w-4 h-4"
                  />
                  Display testimonials section on homepage
                </label>
                <button
                  type="button"
                  onClick={() =>
                    setTestimonialItems((prev) => [
                      ...prev,
                      { quote: "", author: "", role: "", county: "Delaware County, PA", accent: "blue" },
                    ])
                  }
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary/10 text-primary hover:bg-primary/20 text-xs font-bold cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" /> Add Testimonial
                </button>
              </div>

              <div className="space-y-4">
                {testimonialItems.map((item, idx) => (
                  <div key={idx} className="p-4 rounded-xl border border-border bg-muted/20 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                        Review #{idx + 1}
                      </span>
                      <button
                        type="button"
                        onClick={() => setTestimonialItems((prev) => prev.filter((_, i) => i !== idx))}
                        className="text-xs text-destructive hover:underline inline-flex items-center gap-1 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" /> Remove
                      </button>
                    </div>
                    <textarea
                      value={item.quote}
                      onChange={(e) => updateTestimonial(idx, "quote", e.target.value)}
                      rows={3}
                      placeholder="Quote from patient family or clinician..."
                      className="w-full border border-input bg-background rounded-lg p-2.5 text-sm outline-none focus:ring-2 focus:ring-primary"
                    />
                    <div className="grid sm:grid-cols-3 gap-2.5">
                      <input
                        type="text"
                        value={item.author}
                        onChange={(e) => updateTestimonial(idx, "author", e.target.value)}
                        placeholder="Author (e.g. Margaret H.)"
                        className="border border-input bg-background rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary"
                      />
                      <input
                        type="text"
                        value={item.role}
                        onChange={(e) => updateTestimonial(idx, "role", e.target.value)}
                        placeholder="Role (e.g. Patient's Daughter)"
                        className="border border-input bg-background rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary"
                      />
                      <input
                        type="text"
                        value={item.county}
                        onChange={(e) => updateTestimonial(idx, "county", e.target.value)}
                        placeholder="County (e.g. Delaware County, PA)"
                        className="border border-input bg-background rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="p-4 border-t bg-muted/10 flex justify-end gap-3">
              <button
                onClick={() => setActiveEditor(null)}
                className="px-4 py-2 border rounded-lg font-semibold text-sm hover:bg-muted transition-colors"
              >
                Close
              </button>
              <button
                onClick={handleSaveTestimonials}
                disabled={saveContentMutation.isPending}
                className="px-6 py-2 bg-primary text-primary-foreground rounded-lg font-bold text-sm hover:bg-primary/90 transition-colors flex items-center gap-2 disabled:opacity-50"
              >
                {saveContentMutation.isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                Save Reviews
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
