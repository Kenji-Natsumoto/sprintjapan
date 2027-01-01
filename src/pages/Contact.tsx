import { useEffect, useState } from 'react';
import { Check, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import SjShell from '@/components/SjShell';
import { z } from 'zod';
import { trackFormSubmission } from '@/hooks/useAnalytics';
import '@/styles/sj-contact.css';

const contactSchema = z.object({
  company: z.string().trim().min(1, { message: "会社名を入力してください" }).max(100, { message: "会社名は100文字以内で入力してください" }),
  department: z.string().trim().min(1, { message: "部署・役職を入力してください" }).max(100, { message: "部署・役職は100文字以内で入力してください" }),
  name: z.string().trim().min(1, { message: "お名前を入力してください" }).max(100, { message: "お名前は100文字以内で入力してください" }),
  email: z.string().trim().email({ message: "有効なメールアドレスを入力してください" }).max(255, { message: "メールアドレスは255文字以内で入力してください" }),
  phone: z.string().trim().max(20, { message: "電話番号は20文字以内で入力してください" }).optional(),
  message: z.string().trim().min(1, { message: "お問い合わせ内容を入力してください" }).max(2000, { message: "お問い合わせ内容は2000文字以内で入力してください" }),
});

const Contact = () => {
  const { toast } = useToast();
  useEffect(() => {
    document.title = 'お問い合わせ｜スプリントジャパン株式会社';
  }, []);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    company: '',
    department: '',
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate form data
    try {
      contactSchema.parse(formData);
      setErrors({});
    } catch (error) {
      if (error instanceof z.ZodError) {
        const fieldErrors: Record<string, string> = {};
        error.errors.forEach((err) => {
          if (err.path[0]) {
            fieldErrors[err.path[0].toString()] = err.message;
          }
        });
        setErrors(fieldErrors);
        toast({
          title: "入力エラー",
          description: "入力内容を確認してください。",
          variant: "destructive",
        });
        return;
      }
    }

    setIsSubmitting(true);

    try {
      const { data, error } = await supabase.functions.invoke('send-contact-email', {
        body: formData,
      });

      if (error) throw error;

      setIsSubmitted(true);
      trackFormSubmission('contact_form');
      toast({
        title: "送信完了",
        description: "お問い合わせを受け付けました。1営業日以内にご連絡いたします。",
      });
    } catch (error: any) {
      console.error('Error sending email:', error);
      toast({
        title: "送信エラー",
        description: "送信中にエラーが発生しました。もう一度お試しください。",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <SjShell>
        <div className="sj-native sj-contact sj-contact-success">
          <div className="phero">
            <div className="wrap contact-wrap">
              <div className="contact-card contact-success-card">
                <div className="contact-success-icon">
                  <Check className="contact-check" size={40} />
                </div>
                <h1 className="contact-success-title">お問い合わせありがとうございます</h1>
                <p className="contact-success-copy">
                  ご登録いただいたメールアドレスに自動返信メールをお送りしました。<br />
                  担当者より1営業日以内にご連絡させていただきます。
                </p>
                <div className="contact-success-actions">
                  <p className="contact-note">
                    お急ぎの場合は、以下のお問い合わせ先までご連絡ください。
                  </p>
                  <Button className="contact-button contact-back" variant="hero" onClick={() => setIsSubmitted(false)}>
                    フォームに戻る
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </SjShell>
    );
  }

  return (
    <SjShell>
      <div id="top" className="sj-native sj-contact">
        {/* Header Section */}
        <div className="phero">
          <div className="wrap">
            <div className="label contact-kicker">
              <Mail className="contact-mail" />
              <p className="contact-kicker-text">
                お気軽にお問い合わせください
              </p>
            </div>
            <h1>お問い合わせ</h1>
            <p className="contact-lead">
              お気軽にお問い合わせください。ご紹介・情報交換からのご連絡も歓迎です。担当者より1営業日以内にご連絡いたします。
            </p>
          </div>
        </div>

        <div className="wrap contact-wrap contact-form-area">
          {/* Form */}
          <form onSubmit={handleSubmit} className="contact-card contact-form">
            <div>
              <Label htmlFor="company" className="contact-label">
                会社名 <span className="contact-required">*</span>
              </Label>
              <Input
                id="company"
                type="text"
                required
                aria-required="true"
                value={formData.company}
                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                className="contact-input"
                placeholder="例：株式会社〇〇"
              />
              {errors.company && (
                <p className="contact-error">{errors.company}</p>
              )}
            </div>

            <div>
              <Label htmlFor="department" className="contact-label">
                部署・役職 <span className="contact-required">*</span>
              </Label>
              <Input
                id="department"
                type="text"
                required
                aria-required="true"
                value={formData.department}
                onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                className="contact-input"
                placeholder="例：事業開発部 部長"
              />
              {errors.department && (
                <p className="contact-error">{errors.department}</p>
              )}
            </div>

            <div>
              <Label htmlFor="name" className="contact-label">
                ご担当者名 <span className="contact-required">*</span>
              </Label>
              <Input
                id="name"
                type="text"
                required
                aria-required="true"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="contact-input"
                placeholder="例：山田 太郎"
              />
              {errors.name && (
                <p className="contact-error">{errors.name}</p>
              )}
            </div>

            <div>
              <Label htmlFor="email" className="contact-label">
                メールアドレス <span className="contact-required">*</span>
              </Label>
              <Input
                id="email"
                type="email"
                required
                aria-required="true"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="contact-input"
                placeholder="example@company.co.jp"
              />
              {errors.email && (
                <p className="contact-error">{errors.email}</p>
              )}
            </div>

            <div>
              <Label htmlFor="phone" className="contact-label">
                電話番号（任意）
              </Label>
              <Input
                id="phone"
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="contact-input"
                placeholder="例：03-1234-5678"
              />
              {errors.phone && (
                <p className="contact-error">{errors.phone}</p>
              )}
            </div>

            <div>
              <Label htmlFor="message" className="contact-label">
                お問い合わせ内容 <span className="contact-required">*</span>
              </Label>
              <Textarea
                id="message"
                required
                aria-required="true"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="contact-input contact-textarea"
                placeholder="お問い合わせ内容をご記入ください。"
              />
              {errors.message && (
                <p className="contact-error">{errors.message}</p>
              )}
            </div>

            <div className="contact-submit">
              <Button 
                type="submit" 
                variant="hero" 
                size="lg" 
                className="contact-button"
                aria-label="お問い合わせを送信する"
                disabled={isSubmitting}
              >
                {isSubmitting ? '送信中...' : 'お問い合わせを送信する'}
              </Button>
            </div>
          </form>

          <p className="contact-note contact-privacy">
            ご入力いただいた情報は、お問い合わせへの回答およびご連絡のみに使用いたします。<br />
            個人情報の取り扱いについては、当社プライバシーポリシーに準じます。
          </p>
        </div>
      </div>

    </SjShell>
  );
};

export default Contact;
