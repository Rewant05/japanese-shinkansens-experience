import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import ContactSection from "@/components/ContactSection";

export const metadata: Metadata = {
  title: "お問い合わせ | 蒼雷新幹線",
  description: "蒼雷新幹線へのお問い合わせ、お電話・メールでのご連絡先をご案内します。",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        tag="Contact"
        title="お問い合わせ"
        subtitle="ご質問・ご要望がございましたら、お気軽にお問い合わせください。"
      />
      <ContactSection />
    </>
  );
}
