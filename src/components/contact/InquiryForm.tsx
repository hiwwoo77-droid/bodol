"use client";

import { useMemo, useState } from "react";
import { Send, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/Button";

const defaultForm = {
  name: "",
  email: "",
  category: "주문 제작",
  message: "",
};

const categories = ["주문 제작", "선물 상담", "전시 협업", "브랜드 프로젝트"];

export function InquiryForm() {
  const [form, setForm] = useState(defaultForm);
  const [sent, setSent] = useState(false);

  const isValid = useMemo(() => {
    return form.name.trim() && form.email.trim() && form.message.trim();
  }, [form]);

  const handleChange =
    (key: keyof typeof defaultForm) =>
    (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      setSent(false);
      setForm((current) => ({ ...current, [key]: event.target.value }));
    };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!isValid) return;

    const subject = `[보돌이네 마법가게] ${form.category} 문의 - ${form.name}`;
    const body = [
      `이름: ${form.name}`,
      `이메일: ${form.email}`,
      `문의 분류: ${form.category}`,
      "",
      form.message,
    ].join("\n");

    window.location.href = `mailto:bodoriatelier@magicshop.kr?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <form onSubmit={handleSubmit} className="rounded-[30px] border border-white/10 bg-white/7 p-7 backdrop-blur-sm">
      <div className="flex items-center gap-3 text-[#f7e9d5]">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10">
          <Sparkles className="h-4 w-4 text-[#f5d08d]" />
        </div>
        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-[#d5b792]">Inquiry Form</p>
          <p className="mt-1 text-sm text-[#f1e2d1]">답장을 받을 메일과 원하는 쓰임을 남겨주세요.</p>
        </div>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <label className="block">
          <span className="mb-2 block text-sm text-[#e6d4c3]">이름</span>
          <input
            value={form.name}
            onChange={handleChange("name")}
            className="h-12 w-full rounded-2xl border border-white/10 bg-black/15 px-4 text-base text-white outline-none transition-colors placeholder:text-[#ac93a0] focus:border-[#f5d08d]"
            placeholder="보돌이"
          />
        </label>
        <label className="block">
          <span className="mb-2 block text-sm text-[#e6d4c3]">이메일</span>
          <input
            type="email"
            value={form.email}
            onChange={handleChange("email")}
            className="h-12 w-full rounded-2xl border border-white/10 bg-black/15 px-4 text-base text-white outline-none transition-colors placeholder:text-[#ac93a0] focus:border-[#f5d08d]"
            placeholder="you@example.com"
          />
        </label>
        <label className="block md:col-span-2">
          <span className="mb-2 block text-sm text-[#e6d4c3]">문의 분류</span>
          <select
            value={form.category}
            onChange={handleChange("category")}
            className="h-12 w-full rounded-2xl border border-white/10 bg-black/15 px-4 text-base text-white outline-none transition-colors focus:border-[#f5d08d]"
          >
            {categories.map((category) => (
              <option key={category} value={category} className="text-black">
                {category}
              </option>
            ))}
          </select>
        </label>
        <label className="block md:col-span-2">
          <span className="mb-2 block text-sm text-[#e6d4c3]">어떤 마법이 필요한가요?</span>
          <textarea
            value={form.message}
            onChange={handleChange("message")}
            className="min-h-36 w-full rounded-2xl border border-white/10 bg-black/15 px-4 py-3 text-base text-white outline-none transition-colors placeholder:text-[#ac93a0] focus:border-[#f5d08d]"
            placeholder="선물하려는 사람, 원하는 분위기, 사용 장면을 알려주세요."
          />
        </label>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-4">
        <Button
          type="submit"
          size="lg"
          className="rounded-full bg-[#f3cc87] px-8 text-[#2d1a1b] hover:bg-[#f0c16a] disabled:bg-[#8d7857] disabled:text-[#2d1a1b]"
          disabled={!isValid}
        >
          <Send className="mr-2 h-4 w-4" />
          문의 메일 작성하기
        </Button>
        <p className="text-sm text-[#d6c2b5]">
          {sent ? "메일 앱이 열렸어요. 내용 확인 후 보내주시면 됩니다." : "간단한 정보만 적으면 메일 제목과 본문이 자동으로 채워집니다."}
        </p>
      </div>
    </form>
  );
}
