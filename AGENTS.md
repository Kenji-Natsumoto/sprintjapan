
## AIネイティブ経営塾
- Copy for /service/ai-native-management-school and /lp/ai-native-management-school lives only in `src/data/keieiJukuContent.ts`; pages and `KeieiJukuSections` read from it. Why: one source keeps the two variants identical.
- `/rfi` and the LP share `src/components/KeieiJukuInquiryForm.tsx`, which posts to `send-rfi-email`; keep the function's allowed `interests` / `requestType` / `source` rules in step with the form. Why: a mismatch returns 400.
