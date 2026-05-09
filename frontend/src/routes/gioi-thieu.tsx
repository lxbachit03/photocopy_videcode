import { createFileRoute } from '@tanstack/react-router'
import {
  buildMeta,
  buildOrganizationSchema,
  buildWebsiteSchema,
  businessInfo,
} from '../lib/seo'

export const Route = createFileRoute('/gioi-thieu')({
  head: () =>
    buildMeta({
      title: 'Giới Thiệu Photocopy Hoàng Dung | Dịch Vụ In Ấn Toàn Quốc',
      description:
        'Tìm hiểu về Photocopy Hoàng Dung - Đơn vị cung cấp dịch vụ photocopy, in màu, in menu, bao thư và tem nhãn uy tín. Giao hàng toàn quốc, báo giá nhanh chóng.',
      path: '/gioi-thieu',
      keywords: [
        'giới thiệu photocopy hoàng dung',
        'in ấn toàn quốc',
        'xưởng in uy tín',
        'dịch vụ photocopy',
        'in màu',
        'in menu',
      ],
      structuredData: [buildOrganizationSchema(), buildWebsiteSchema()],
    }),
  component: AboutPage,
})

function AboutPage() {
  return (
    <main className="flex min-h-screen flex-col bg-white">
      {/* Header / Hero Section */}
      <section className="bg-slate-50 py-16 px-6 lg:py-24">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="mb-4 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
            Về Photocopy Hoàng Dung
          </h1>
          <p className="mx-auto mb-8 max-w-2xl text-lg text-slate-600 sm:text-xl leading-relaxed">
            Đối tác tin cậy cho mọi nhu cầu in ấn và photocopy toàn quốc. Chúng tôi chuyên cung cấp dịch vụ in màu, photocopy tài liệu, in menu, bao thư và decal tem nhãn với chất lượng cao và thời gian hoàn thành nhanh chóng.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href={businessInfo.zaloUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center justify-center rounded-lg bg-[#0068ff] px-8 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#0055d4] focus:outline-none focus:ring-2 focus:ring-[#0068ff] focus:ring-offset-2"
            >
              Chat Zalo nhận báo giá
            </a>
            <a
              href={`tel:${businessInfo.phone}`}
              className="inline-flex h-12 items-center justify-center rounded-lg border-2 border-[#137fec] bg-white px-8 text-sm font-bold text-[#137fec] shadow-sm transition-colors hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-[#137fec] focus:ring-offset-2"
            >
              Gọi ngay {businessInfo.displayPhone}
            </a>
          </div>
        </div>
      </section>

      {/* Core Capabilities Section */}
      <section className="py-16 px-6 lg:py-20">
        <div className="mx-auto max-w-5xl">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Năng lực & Kinh nghiệm
            </h2>
            <p className="mt-4 text-lg text-slate-600">
              Đáp ứng đa dạng nhu cầu in ấn từ số lượng ít đến các dự án lớn.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {/* Capability 1 */}
            <div className="rounded-2xl border border-slate-100 bg-slate-50 p-8 text-center transition-shadow hover:shadow-md">
              <span
                className="material-symbols-outlined mb-4 text-4xl text-[#137fec]"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                print
              </span>
              <h3 className="mb-3 text-xl font-bold text-slate-900">In ấn khổ lớn & Đa dạng</h3>
              <p className="text-slate-600">
                Hệ thống máy in hiện đại, hỗ trợ in các khổ từ A5 đến A0. Đảm bảo bản in sắc nét, màu sắc trung thực cho tài liệu, menu và poster.
              </p>
            </div>

            {/* Capability 2 */}
            <div className="rounded-2xl border border-slate-100 bg-slate-50 p-8 text-center transition-shadow hover:shadow-md">
              <span
                className="material-symbols-outlined mb-4 text-4xl text-[#137fec]"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                inventory_2
              </span>
              <h3 className="mb-3 text-xl font-bold text-slate-900">Chiết khấu số lượng lớn</h3>
              <p className="text-slate-600">
                Giá in cực tốt cho các đơn hàng số lượng nhiều. Tối ưu chi phí cho nhà hàng, quán cafe, công ty và trường học.
              </p>
            </div>

            {/* Capability 3 */}
            <div className="rounded-2xl border border-slate-100 bg-slate-50 p-8 text-center transition-shadow hover:shadow-md">
              <span
                className="material-symbols-outlined mb-4 text-4xl text-[#137fec]"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                bolt
              </span>
              <h3 className="mb-3 text-xl font-bold text-slate-900">Tốc độ & Xử lý gấp</h3>
              <p className="text-slate-600">
                Nhận file online, tư vấn chốt đơn nhanh chóng. Ưu tiên xử lý các đơn hàng cần gấp, lấy trong ngày.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="bg-slate-900 py-16 px-6 text-white lg:py-20">
        <div className="mx-auto max-w-5xl">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Tại sao chọn chúng tôi?
            </h2>
          </div>

          <div className="grid gap-12 sm:grid-cols-3">
            <div className="text-center">
              <span className="material-symbols-outlined mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-slate-800 mx-auto text-3xl text-emerald-400">
                local_shipping
              </span>
              <h3 className="mb-2 text-xl font-semibold">Giao Hàng Toàn Quốc</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Hỗ trợ đóng gói cẩn thận và gửi hàng đi tất cả các tỉnh thành trên cả nước, đảm bảo sản phẩm đến tay bạn an toàn.
              </p>
            </div>
            <div className="text-center">
              <span className="material-symbols-outlined mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-slate-800 mx-auto text-3xl text-blue-400">
                verified
              </span>
              <h3 className="mb-2 text-xl font-semibold">Chất Lượng Đảm Bảo</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Mọi sản phẩm từ danh thiếp, bao thư đến tem nhãn đều được kiểm tra kỹ lưỡng trước khi giao, cam kết đúng quy cách.
              </p>
            </div>
            <div className="text-center">
              <span className="material-symbols-outlined mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-slate-800 mx-auto text-3xl text-amber-400">
                support_agent
              </span>
              <h3 className="mb-2 text-xl font-semibold">Hỗ Trợ Tận Tâm</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Đội ngũ tư vấn nhiệt tình, sẵn sàng hỗ trợ chỉnh sửa file cơ bản và tư vấn chất liệu phù hợp nhất cho nhu cầu của bạn.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-6 lg:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="mb-6 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Sẵn sàng bắt đầu dự án in ấn của bạn?
          </h2>
          <p className="mb-8 text-lg text-slate-600">
            Liên hệ với chúng tôi ngay hôm nay để nhận báo giá chi tiết và được tư vấn miễn phí về chất liệu, quy cách in.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href={businessInfo.zaloUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 w-full sm:w-auto items-center justify-center rounded-lg bg-[#0068ff] px-8 text-sm font-bold text-white shadow-sm transition hover:bg-[#0055d4]"
            >
              Liên hệ qua Zalo
            </a>
            <a
              href={`mailto:${businessInfo.email}`}
              className="inline-flex h-12 w-full sm:w-auto items-center justify-center rounded-lg border-2 border-slate-200 bg-white px-8 text-sm font-bold text-slate-700 shadow-sm transition hover:bg-slate-50 hover:text-slate-900"
            >
              Gửi Email cho chúng tôi
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}
