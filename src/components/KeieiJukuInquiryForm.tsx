import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import { trackFormSubmission, trackKeieiJukuLead } from '@/hooks/useAnalytics';
import { KEIEI_JUKU_INTEREST, KeieiJukuRequestType, sanitizeKeieiJukuSource } from '@/data/keieiJukuContent';

interface Props {
  location: 'rfi' | 'lp';
  /** 初期の「ご希望」 */
  requestType?: KeieiJukuRequestType;
  /** 同じ値をもう一度当てたいとき（乙のボタンから）に増やす番号 */
  requestTypeNonce?: number;
  onSubmittedChange?: (submitted: boolean) => void;
}

const REQUEST_OPTIONS: { value: KeieiJukuRequestType; label: string }[] = [
  { value: 'consult', label: '話を聞いてみたい（ご相談）' },
  { value: 'whitepaper', label: 'ホワイトペーパーを受け取りたい' },
];

const KeieiJukuInquiryForm = ({ location, requestType: initialType = 'consult', requestTypeNonce = 0, onSubmittedChange }: Props) => {
  const { toast } = useToast();
  const [searchParams] = useSearchParams();
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [requestType, setRequestType] = useState<KeieiJukuRequestType>(initialType);
  const [formData, setFormData] = useState({ company: '', department: '', name: '', email: '', message: '' });

  useEffect(() => {
    setRequestType(initialType);
  }, [initialType, requestTypeNonce]);

  const setSubmitted = (v: boolean) => {
    setIsSubmitted(v);
    onSubmittedChange?.(v);
  };

  const id = (name: string) => `kj-${location}-${name}`;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.company || !formData.department || !formData.name || !formData.email) {
      toast({ title: '入力エラー', description: '必須項目をすべて入力してください。', variant: 'destructive' });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      toast({ title: '入力エラー', description: '有効なメールアドレスを入力してください。', variant: 'destructive' });
      return;
    }

    const source = sanitizeKeieiJukuSource(searchParams.get('from')) || location;
    setIsSubmitting(true);

    try {
      const { error } = await supabase.functions.invoke('send-rfi-email', {
        body: { ...formData, interests: [KEIEI_JUKU_INTEREST], requestType, source },
      });
      if (error) throw error;

      setSubmitted(true);
      trackFormSubmission(location === 'lp' ? 'keiei_juku_lp_form' : 'rfi_form');
      // 名前・メール・会社名は送らない
      trackKeieiJukuLead(requestType, location, source);
      toast({
        title: '送信完了',
        description: 'お問い合わせを受け付けました。確認のメールをお送りしました。担当者より1営業日以内にご連絡いたします。',
      });
    } catch (error) {
      console.error('Error sending inquiry:', error);
      toast({
        title: '送信エラー',
        description: '送信中にエラーが発生しました。もう一度お試しください。',
        variant: 'destructive',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    const Heading = location === 'rfi' ? 'h1' : 'h2';
    return (
      <div className="glass-card p-8 md:p-12 text-center">
        <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-6 glow-primary">
          <Check className="text-primary" size={40} />
        </div>
        <Heading className="text-2xl md:text-3xl font-bold mb-4">お問い合わせありがとうございます</Heading>
        <p className="text-foreground/80 mb-8">
          ご登録いただいたメールアドレスに確認のメールをお送りしました。
          <br />
          担当者より1営業日以内にご連絡いたします。
        </p>
        <Button variant="hero" onClick={() => setSubmitted(false)}>
          フォームに戻る
        </Button>
      </div>
    );
  }

  const field = (
    key: 'company' | 'department' | 'name' | 'email',
    label: string,
    placeholder: string,
    type = 'text',
  ) => (
    <div>
      <Label htmlFor={id(key)} className="text-base">
        {label} <span className="text-destructive">*</span>
      </Label>
      <Input
        id={id(key)}
        type={type}
        required
        aria-required="true"
        value={formData[key]}
        onChange={(e) => setFormData({ ...formData, [key]: e.target.value })}
        className="mt-2"
        placeholder={placeholder}
      />
    </div>
  );

  return (
    <>
      <form onSubmit={handleSubmit} className="glass-card p-6 md:p-8 space-y-6">
        <fieldset>
          <legend className="text-base font-medium mb-3">
            ご希望 <span className="text-destructive">*</span>
          </legend>
          <RadioGroup
            value={requestType}
            onValueChange={(v) => setRequestType(v as KeieiJukuRequestType)}
            required
            aria-required="true"
            className="space-y-1"
          >
            {REQUEST_OPTIONS.map((opt) => (
              <div key={opt.value} className="flex items-center space-x-2">
                <RadioGroupItem value={opt.value} id={id(`type-${opt.value}`)} />
                <Label htmlFor={id(`type-${opt.value}`)} className="cursor-pointer text-sm font-medium">
                  {opt.label}
                </Label>
              </div>
            ))}
          </RadioGroup>
        </fieldset>

        {field('company', '会社名', '例：株式会社〇〇')}
        {field('department', '部署・役職', '例：代表取締役')}
        {field('name', 'ご担当者名', '例：山田 太郎')}
        {field('email', 'メールアドレス', 'example@company.co.jp', 'email')}

        <div>
          <Label htmlFor={id('message')} className="text-base">
            ご要望・メッセージ（任意）
          </Label>
          <Textarea
            id={id('message')}
            value={formData.message}
            maxLength={2000}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            className="mt-2 min-h-32"
            placeholder="例：御社の今の課題、目指す姿など"
          />
        </div>

        <div className="pt-2">
          <Button type="submit" variant="hero" size="lg" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? '送信中...' : '送信する'}
          </Button>
        </div>
      </form>

      <p className="text-sm text-muted-foreground text-center mt-8">
        ご入力いただいた情報は、ご連絡と資料のお届けのみに使用いたします。
        <br />
        個人情報の取り扱いについては、当社プライバシーポリシーに準じます。
      </p>
    </>
  );
};

export default KeieiJukuInquiryForm;
