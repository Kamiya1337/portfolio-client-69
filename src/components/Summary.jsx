import { portfolioData } from '../data/portfolioData';

const sections = [
  {
    number: '01',
    label: 'Kiến thức',
    title: 'Kiến thức & Kỹ năng đã đạt được',
    copy: `Trước đây, em từng nghĩ làm portfolio chỉ đơn giản là gom tất cả bài tập lại rồi đưa lên một trang web cho đủ số lượng. Nhưng khi thực sự bắt tay vào làm, em mới nhận ra nếu chỉ tải file lên một cách máy móc, tổng thể nhìn sẽ rất rời rạc. Người xem cũng khó có thể hình dung được quá trình nỗ lực và sự thay đổi của bản thân em qua từng chặng đường.

Nhờ học phần này, em đã biết cách quản lý và sắp xếp tài liệu một cách khoa học hơn—từ việc đặt tên file rõ ràng cho đến cách chia bố cục nội dung logic để người đọc dễ dàng theo dõi. Một thay đổi lớn khác là tư duy của em khi làm việc với AI. Trước đây em thường đặt câu hỏi khá cảm tính, nghĩ gì hỏi nấy. Nhưng sau khi được học sâu về prompt, em hiểu rằng nếu mình cung cấp đủ bối cảnh, yêu cầu cụ thể và định dạng rõ ràng, AI sẽ trở thành một trợ lý đắc lực, đưa ra kết quả chính xác và tối ưu hơn rất nhiều.

Việc tự tay xây dựng portfolio dưới dạng một website cũng giúp em rèn luyện tư duy thiết kế sản phẩm số. Em phải học cách đặt mình vào vị trí của người xem để cân nhắc từ bố cục giao diện, cách lồng ghép link báo cáo cho đến việc sắp xếp các minh chứng, sao cho tổng thể vừa trực quan, vừa giúp người đọc nắm bắt thông tin một cách nhanh chóng nhất.`,
  },
  {
    number: '02',
    label: 'Thách thức',
    title: 'Khó khăn gặp phải',
    copy: `Đối với em, thử thách lớn nhất không nằm ở việc hoàn thiện từng bài báo cáo riêng lẻ, mà là làm sao để kết nối tất cả chúng lại thành một chỉnh thể đồng nhất. Khi đưa nội dung lên website, em đã phải dành rất nhiều thời gian để căn chỉnh lại từ bố cục, màu sắc, cách hiển thị bảng rubric cho đến việc tối ưu giao diện khi in hoặc xuất file PDF.
Trong quá trình xử lý, em có chủ động dùng AI để hỗ trợ tìm ý tưởng giao diện, tối ưu các đoạn code và rà soát lại nội dung. Tuy nhiên, em không lạm dụng hay bê nguyên những gì AI tạo ra vào bài làm của mình, thay vào đó, em luôn tự tay chạy thử, kiểm tra lỗi, chủ động điều chỉnh những điểm chưa hợp lý và thay thế những câu từ chung chung bằng chính dữ liệu và trải nghiệm thực tế mà em đã trải qua.`,
  },
  {
    number: '03',
    label: 'Next Steps',
    title: 'Kế hoạch hoàn thiện',
    copy: `Bước tiếp theo sau khi khung giao diện cơ bản hoàn thành là tiến hành rà soát kỹ thuật toàn diện. Em sẽ kiểm chứng tính chính xác của tất cả các liên kết báo cáo PDF để đảm bảo chúng trỏ đúng nguồn dữ liệu. Đối với những bài tập có phần minh chứng được tích hợp trực tiếp trong báo cáo chính, em sẽ ghi chú rõ ràng và mạch lạc, kiên quyết không tạo thêm các liên kết ảo hay làm sai lệch dữ liệu thực tế. Cuối cùng, việc tối ưu hóa định dạng hiển thị và kiểm tra kỹ lưỡng file PDF xuất bản (Print PDF) là ưu tiên hàng đầu, nhằm bảo toàn cấu trúc thẩm mỹ, font chữ chuẩn xác và tính toàn vẹn của nội dung khi nộp lên hệ thống.`,
  },
];

export default function Summary() {
  const { student } = portfolioData;
  return (
    <div className="paper-texture min-h-screen">
      <header className="relative px-6 pb-16 pt-20 sm:px-8 xl:px-16 xl:pt-28"><span className="bow-mark -left-6 top-12 text-[14rem] rotate-[-15deg]">❦</span><div className="mx-auto max-w-[1360px]"><p className="editorial-label">05 Reflection</p><h1 className="mt-5 max-w-4xl font-display text-[clamp(4rem,8vw,8rem)] font-semibold italic leading-[0.9] text-cherry">Tổng kết &amp; Suy ngẫm</h1><div className="mt-7 h-1 w-24 bg-cherry" /><p className="mt-7 max-w-2xl text-base leading-8 text-muted-dark">Nhìn lại hành trình học tập, những khó khăn đã trải qua và cam kết hoàn thiện Portfolio một cách trung thực.</p></div></header>
      <main className="mx-auto grid max-w-[1360px] gap-12 px-6 pb-28 sm:px-8 xl:grid-cols-12 xl:px-16">
        <div className="space-y-20 xl:col-span-7">{sections.map((section) => <section key={section.number} className="grid gap-6 border-t border-border-light pt-10 md:grid-cols-[80px_1fr]"><span className="font-display text-4xl italic text-cherry">{section.number}</span><div><p className="editorial-label">{section.label}</p><h2 className="mt-3 font-display text-4xl font-semibold italic text-cherry">{section.title}</h2><p className="mt-7 whitespace-pre-line text-base leading-8 text-charcoal">{section.copy}</p></div></section>)}</div>
        <aside className="xl:col-span-5">
          <div className="sticky top-28">
            <img src="/avatar-dinh-thai-son.jpg" alt={student.name} className="aspect-[3/4] w-full object-cover grayscale-[0.2]" />
            <p className="mt-5 text-right font-display text-xl italic text-burgundy">— Portfolio by {student.name}, {student.academicYear}</p>
          </div>
        </aside>
        <section className="border border-border-light bg-cherry p-8 text-ivory sm:p-12 xl:col-span-12"><p className="dark-editorial-label">Academic Integrity</p><h2 className="mt-4 font-display text-4xl font-semibold italic">Cam kết Liêm chính Học thuật</h2><p className="mt-7 whitespace-pre-line text-base italic leading-8 text-muted-light">{`Em, Nguyễn Khánh Hợp, xin cam kết toàn bộ nội dung báo cáo và tài liệu minh chứng trong portfolio này hoàn toàn phản ánh trung thực quá trình học tập, nghiên cứu và tự hoàn thiện của bản thân. Trong suốt lộ trình thực hiện, em đã chủ động ứng dụng AI như một công cụ hỗ trợ tư duy—bao gồm việc tham khảo cấu trúc trình bày, tối ưu hóa mã nguồn và rà soát tính logic của các lập luận.

Tuy nhiên, em luôn xác định rõ ranh giới giữa việc sử dụng AI như một phương tiện trợ lực và trách nhiệm tự học, tự chịu trách nhiệm với sản phẩm của mình. Mọi minh chứng, số liệu và liên kết ở đây đều được xây dựng trên kết quả thực hành thực tế, tuyệt đối không có sự thêu dệt hay ngụy tạo thông tin. Portfolio này là lời cam kết của em về sự nghiêm túc và đạo đức học thuật trong kỷ nguyên số.

Em xin chân thành cảm ơn thầy cô đã dành thời gian theo dõi và đánh giá hành trình này.`}</p><div className="mt-10 border-t border-border-dark pt-6"><p className="dark-editorial-label">Student</p><p className="mt-2 font-display text-3xl italic">{student.name}</p></div></section>
      </main>
    </div>
  );
}
