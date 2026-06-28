"use client";

/* eslint-disable @next/next/no-img-element */

import { FormEvent, useEffect, useRef, useState } from "react";

type HeroSlide = {
  src: string;
  alt: string;
  caption: string;
};

type Service = {
  icon: string;
  title: string;
  description: string;
  iconClassName: string;
};

type PricePackage = {
  title: string;
  price: string;
  items: string[];
  featured?: boolean;
};

type Review = {
  author: string;
  quote: string;
};

const heroSlides: HeroSlide[] = [
  {
    src: "/assets/pet-grooming-hero.png",
    alt: "明亮宠物洗护店内，一只包着毛巾的小狗正在护理台上等待洗护",
    caption: "洗护护理区",
  },
  {
    src: "/assets/pet-shop-reception.png",
    alt: "宠物洗护店接待区，前台整洁并陈列护理用品和毛巾",
    caption: "温暖接待区",
  },
  {
    src: "/assets/pet-shop-bath.png",
    alt: "宠物洗护店沐浴区，护理师正在为小狗温柔冲洗",
    caption: "低压沐浴区",
  },
  {
    src: "/assets/pet-shop-styling.png",
    alt: "宠物洗护店造型台，小狗正在被护理师轻柔梳理",
    caption: "精修造型区",
  },
];

const services: Service[] = [
  {
    icon: "浴",
    title: "基础洗护",
    description:
      "温和沐浴、吹干拉毛、耳道清洁、脚底毛修剪和指甲护理，适合日常维持清爽。",
    iconClassName: "bg-[#d7efe4]",
  },
  {
    icon: "剪",
    title: "精修造型",
    description:
      "按品种和主人偏好做圆脸、短毛、梨形腿等造型，兼顾好看与后续打理难度。",
    iconClassName: "bg-[#dbeafd]",
  },
  {
    icon: "护",
    title: "皮毛护理",
    description:
      "针对干燥、打结、换毛期和敏感皮肤，提供开结、护毛、药浴辅助和深层清洁。",
    iconClassName: "bg-[#ffe1d9]",
  },
];

const processSteps = [
  {
    title: "到店评估",
    description: "检查毛结、皮肤、耳朵和指甲状态，确认宠物情绪。",
  },
  {
    title: "温和洗护",
    description: "使用分区清洁和低噪吹干，减少紧张感。",
  },
  {
    title: "修剪整理",
    description: "按沟通方案修剪造型，重点处理脚底、腹底和眼周。",
  },
  {
    title: "护理反馈",
    description: "发送完成照片，提示皮肤、毛量和下次护理时间。",
  },
];

const pricePackages: PricePackage[] = [
  {
    title: "小型犬日常洗护",
    price: "￥88",
    items: ["适合 8kg 以下犬只", "含沐浴、吹干、指甲", "约 45-70 分钟完成"],
  },
  {
    title: "猫咪低压洗护",
    price: "￥168",
    items: ["单猫独立安静空间", "低噪吹干与梳毛", "可备注胆小或怕水情况"],
    featured: true,
  },
  {
    title: "造型精修套餐",
    price: "￥198",
    items: ["含基础洗护和造型修剪", "适合贵宾、比熊、约克夏", "护理前确认参考造型"],
  },
];

const reviews: Review[] = [
  {
    author: "小柯基主人",
    quote: "第一次来就很安心，洗完毛很蓬，脚底和耳朵都处理得很细。",
  },
  {
    author: "英短主人",
    quote: "猫比较胆小，店员全程很轻声，结束后还发了护理建议。",
  },
  {
    author: "比熊主人",
    quote: "造型比照片还自然，圆脸修得很干净，回家也很好打理。",
  },
];

const contacts = [
  { label: "电", value: "021-8866-1024" },
  { label: "时", value: "周一至周日 10:00-20:00" },
  { label: "址", value: "上海市徐汇区梧桐路 126 号 1 层" },
];

const heroStats = [
  { value: "45 分钟", label: "小型犬基础洗护起" },
  { value: "1 对 1", label: "护理师专属服务" },
  { value: "98%", label: "复购顾客好评率" },
];

function DotButton({
  isActive,
  label,
  onClick,
  variant = "light",
}: {
  isActive: boolean;
  label: string;
  onClick: () => void;
  variant?: "light" | "teal";
}) {
  const activeClass =
    variant === "light" ? "w-6 bg-white" : "w-6 bg-[#196b69]";
  const idleClass =
    variant === "light"
      ? "w-2.5 bg-white/50"
      : "w-2.5 bg-white border-[#196b69]/40";

  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className={`h-2.5 rounded-full border transition-all ${
        isActive ? activeClass : idleClass
      } ${variant === "light" ? "border-white/90" : "border-[#196b69]/40"}`}
    />
  );
}

function Header({ onOpenBooking }: { onOpenBooking: () => void }) {
  return (
    <header className="sticky top-0 z-20 border-b border-[#24313a24] bg-[#fffaf2]/90 backdrop-blur-xl">
      <nav
        className="mx-auto flex min-h-[70px] w-full max-w-[1160px] px-4 items-center justify-between gap-5 max-[900px]:min-h-0 max-[900px]:items-start max-[900px]:py-3.5"
        aria-label="主导航"
      >
        <a
          className="flex items-center gap-[10px] whitespace-nowrap text-lg font-extrabold"
          href="#top"
          aria-label="毛茸茸宠物洗护店首页"
        >
          <span className="grid size-[38px] place-items-center rounded-lg bg-[#196b69] text-xl text-white">
            爪
          </span>
          <span>毛茸茸洗护</span>
        </a>
        <div className="flex items-center gap-5 text-[15px] text-[#667782] max-[900px]:hidden">
          <a className="hover:text-[#196b69]" href="#services">
            服务
          </a>
          <a className="hover:text-[#196b69]" href="#process">
            流程
          </a>
          <a className="hover:text-[#196b69]" href="#pricing">
            价格
          </a>
          <a className="hover:text-[#196b69]" href="#reviews">
            口碑
          </a>
          <a className="hover:text-[#196b69]" href="#contact">
            联系
          </a>
        </div>
        <button
          type="button"
          onClick={onOpenBooking}
          className="inline-flex min-h-11 items-center justify-center rounded-lg bg-[#196b69] px-[18px] font-bold text-white shadow-[0_12px_24px_rgba(25,107,105,0.2)] max-[620px]:hidden"
        >
          预约到店
        </button>
      </nav>
    </header>
  );
}

function HeroCarousel({ onOpenBooking }: { onOpenBooking: () => void }) {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCurrentSlide((slide) => (slide + 1) % heroSlides.length);
    }, 4200);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <section
      className="relative grid min-h-[calc(100vh_-_70px)] items-stretch overflow-hidden bg-[#24313a] after:pointer-events-none after:absolute after:inset-0 after:z-[1] after:bg-[linear-gradient(90deg,rgba(255,243,223,0.94)_0%,rgba(255,243,223,0.72)_38%,rgba(255,243,223,0.08)_72%)]"
      aria-labelledby="hero-title"
    >
      <div className="pointer-events-none absolute inset-0 z-0 min-h-full overflow-hidden">
        <div
          className="flex h-full min-h-[calc(100vh_-_70px)] transition-transform duration-700 ease-out"
          style={{ transform: `translateX(-${currentSlide * 100}%)` }}
          aria-live="polite"
        >
          {heroSlides.map((slide) => (
            <div className="relative h-full min-w-full" key={slide.src}>
              <img
                src={slide.src}
                alt={slide.alt}
                className="h-full min-h-[calc(100vh_-_70px)] w-full object-cover"
              />
              <span className="absolute right-10 top-10 rounded-lg bg-[#fffaf2]/90 px-2.5 py-2 text-[13px] font-extrabold text-[#196b69] max-[620px]:right-4 max-[620px]:top-4">
                {slide.caption}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="relative z-[2] mx-auto flex min-h-[calc(100vh_-_70px)] w-full max-w-[1160px] px-4 items-center py-14 max-[900px]:py-8">
        <div className="w-full max-w-[620px]">
          <span className="inline-flex w-fit items-center gap-2 rounded-lg border border-[#24313a24] bg-white px-2.5 py-1.5 text-[13px] font-extrabold text-[#196b69]">
            社区宠物洗护与护理
          </span>
          <h1
            id="hero-title"
            className="my-4 text-[clamp(40px,6vw,76px)] font-extrabold leading-[1.02] tracking-normal max-[620px]:text-[42px]"
          >
            让每一次洗澡，都像被温柔照顾。
          </h1>
          <p className="mb-6 max-w-[590px] text-lg leading-relaxed text-[#667782]">
            毛茸茸洗护为猫狗提供基础清洁、造型修剪、皮毛护理和幼宠适应服务。透明报价，单宠单笼，护理过程可同步给主人。
          </p>
          <div className="mb-7 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={onOpenBooking}
              className="inline-flex min-h-11 items-center justify-center rounded-lg bg-[#196b69] px-[18px] font-bold text-white shadow-[0_12px_24px_rgba(25,107,105,0.2)]"
            >
              立即预约
            </button>
            <a
              className="inline-flex min-h-11 items-center justify-center rounded-lg border border-[#24313a24] bg-white px-[18px] font-bold text-[#196b69]"
              href="#pricing"
            >
              查看套餐
            </a>
          </div>
          <div
            className="grid max-w-[600px] grid-cols-3 gap-3 max-[620px]:grid-cols-1"
            aria-label="门店数据"
          >
            {heroStats.map((stat) => (
              <div
                className="rounded-lg border border-[#24313a24] bg-white/70 p-3.5"
                key={stat.label}
              >
                <strong className="block text-[22px] leading-none">
                  {stat.value}
                </strong>
                <span className="text-[13px] text-[#667782]">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 right-10 z-[2] flex gap-2 max-[620px]:bottom-4 max-[620px]:right-4">
        {heroSlides.map((slide, index) => (
          <DotButton
            key={slide.src}
            isActive={index === currentSlide}
            label={`展示${slide.caption}`}
            onClick={() => setCurrentSlide(index)}
          />
        ))}
      </div>

      <div className="absolute bottom-[72px] right-10 z-[2] w-full max-w-[280px] rounded-lg bg-white p-4 shadow-[0_20px_54px_rgba(36,49,58,0.16)] max-[620px]:hidden">
        <strong className="mb-1 block">今日可预约 4 个时段</strong>
        <p className="m-0 text-sm text-[#667782]">
          到店前可备注宠物性格、过敏史与常用护理习惯。
        </p>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="py-[74px] max-[620px]:py-[54px]">
      <div className="mx-auto w-full max-w-[1160px] px-4">
        <SectionHead
          title="洗护服务"
          description="从日常清洁到特殊皮毛护理，服务会根据宠物体型、毛量、性格和皮肤状态调整。"
        />
        <div className="grid grid-cols-3 gap-[18px] max-[900px]:grid-cols-2 max-[620px]:grid-cols-1">
          {services.map((service) => (
            <article
              className="min-h-full rounded-lg border border-[#24313a24] bg-white p-6 max-[620px]:p-5"
              key={service.title}
            >
              <div
                className={`mb-[18px] grid size-[46px] place-items-center rounded-lg text-[22px] ${service.iconClassName}`}
                aria-hidden="true"
              >
                {service.icon}
              </div>
              <h3 className="mb-2.5 text-[21px] font-bold">
                {service.title}
              </h3>
              <p className="m-0 leading-relaxed text-[#667782]">
                {service.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section
      id="process"
      className="border-y border-[#24313a24] bg-[#f4fbf7] py-[74px] max-[620px]:py-[54px]"
    >
      <div className="mx-auto w-full max-w-[1160px] px-4">
        <SectionHead
          title="安心流程"
          description="每一步都可追踪，护理前先沟通，护理后给到简单的居家养护建议。"
        />
        <div className="grid grid-cols-4 gap-3.5 max-[900px]:grid-cols-2 max-[620px]:grid-cols-1">
          {processSteps.map((step, index) => (
            <article
              className="min-h-40 rounded-lg border-l-[3px] border-[#196b69] bg-white p-[22px]"
              key={step.title}
            >
              <span className="mb-3.5 block text-sm font-black text-[#e66f57]">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mb-2 text-lg font-bold">{step.title}</h3>
              <p className="m-0 text-sm leading-relaxed text-[#667782]">
                {step.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  return (
    <section
      id="pricing"
      className="bg-white py-[74px] max-[620px]:py-[54px]"
    >
      <div className="mx-auto w-full max-w-[1160px] px-4">
        <SectionHead
          title="透明价格"
          description="实际价格会根据体型、毛量、打结程度和配合度微调，护理前会先确认。"
        />
        <div className="grid grid-cols-3 gap-[18px] max-[900px]:grid-cols-2 max-[620px]:grid-cols-1">
          {pricePackages.map((pricePackage) => (
            <article
              className={`flex min-h-full flex-col gap-4 rounded-lg border bg-white p-6 max-[620px]:p-5 ${
                pricePackage.featured
                  ? "border-[#e66f577a] shadow-[0_18px_44px_rgba(230,111,87,0.12)]"
                  : "border-[#24313a24]"
              }`}
              key={pricePackage.title}
            >
              <h3 className="text-[21px] font-bold">{pricePackage.title}</h3>
              <div className="flex items-baseline gap-1.5 text-[#196b69]">
                <strong className="text-4xl leading-none">
                  {pricePackage.price}
                </strong>
                <span>起</span>
              </div>
              <ul className="m-0 grid list-none gap-[10px] p-0 text-[#667782]">
                {pricePackage.items.map((item) => (
                  <li className="border-t border-[#24313a24] pt-2.5" key={item}>
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ReviewsCarousel() {
  const [currentReview, setCurrentReview] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCurrentReview((review) => (review + 1) % reviews.length);
    }, 5200);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <section id="reviews" className="py-[74px] max-[620px]:py-[54px]">
      <div className="mx-auto w-full max-w-[1160px] px-4">
        <SectionHead
          title="顾客口碑"
          description="老顾客最常提到的是护理师耐心、店内干净和预约时间准。"
        />
        <div className="overflow-hidden rounded-lg">
          <div
            className="flex transition-transform duration-[620ms] ease-out"
            style={{ transform: `translateX(-${currentReview * 100}%)` }}
            aria-live="polite"
          >
            {reviews.map((review) => (
              <article
                className="min-w-full rounded-lg border border-[#24313a24] bg-[#fffaf2] p-[34px] max-[620px]:p-5"
                key={review.author}
              >
                <div
                  className="mb-3 font-black text-[#e66f57]"
                  aria-label="五星评价"
                >
                  ★★★★★
                </div>
                <h3 className="mb-2.5 text-[21px] font-bold">
                  {review.author}
                </h3>
                <p className="m-0 max-w-[760px] text-xl leading-relaxed text-[#667782] max-[620px]:text-base">
                  {review.quote}
                </p>
              </article>
            ))}
          </div>
        </div>
        <div
          className="mt-[18px] flex justify-center gap-2"
          aria-label="顾客口碑轮播控制"
        >
          {reviews.map((review, index) => (
            <DotButton
              key={review.author}
              isActive={index === currentReview}
              label={`展示${review.author}评价`}
              onClick={() => setCurrentReview(index)}
              variant="teal"
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function ContactStrip() {
  return (
    <section
      id="contact"
      className="bg-[#24313a] py-[74px] text-white max-[620px]:py-[54px]"
    >
      <div className="mx-auto flex w-full max-w-[1160px] px-4 flex-wrap items-center justify-between gap-6">
        <div>
          <h2 className="mb-2 text-[clamp(26px,3vw,40px)] font-extrabold leading-[1.12]">
            来店前先聊聊宠物状态。
          </h2>
          <p className="m-0 text-white/75">
            电话预约当天空位，也可以点击顶部按钮填写宠物信息。
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          {contacts.map((contact) => (
            <div
              className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-white/10 px-3"
              key={contact.value}
            >
              <span aria-hidden="true">{contact.label}</span>
              <span>{contact.value}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function BookingModal({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const [submitLabel, setSubmitLabel] = useState("提交预约");
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) {
      document.body.style.overflow = "";
      return;
    }

    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitLabel("已提交，稍后联系");
    window.setTimeout(() => {
      onClose();
      setSubmitLabel("提交预约");
    }, 900);
  }

  return (
    <div
      className={`fixed inset-0 z-40 grid place-items-center bg-[#24313a]/60 p-[18px] transition-opacity ${
        isOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
      }`}
      aria-hidden={!isOpen}
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        className={`max-h-[calc(100vh_-_36px)] w-full max-w-[760px] overflow-auto rounded-lg bg-white shadow-[0_24px_80px_rgba(0,0,0,0.28)] transition-transform ${
          isOpen ? "translate-y-0" : "translate-y-4"
        }`}
        role="document"
      >
        <div className="grid grid-cols-[1fr_40px] items-start gap-4 p-6 pb-0 max-[620px]:px-4">
          <div>
            <h2
              id="booking-title"
              className="mb-2 text-[clamp(28px,4vw,42px)] font-extrabold leading-[1.12]"
            >
              预约一次轻松的洗护。
            </h2>
            <p className="m-0 text-[#667782]">
              填写宠物信息后，门店会在营业时间内联系确认。也可以直接电话预约当天空位。
            </p>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            aria-label="关闭预约弹窗"
            onClick={onClose}
            className="size-10 rounded-lg border border-[#24313a24] bg-white text-2xl leading-none text-[#24313a]"
          >
            ×
          </button>
        </div>

        <div
          className="flex flex-wrap gap-[10px] px-6 pt-[18px] text-sm text-[#667782] max-[620px]:px-4"
          aria-label="门店联系信息"
        >
          <span>电话 021-8866-1024</span>
          <span>周一至周日 10:00-20:00</span>
          <span>上海市徐汇区梧桐路 126 号 1 层</span>
        </div>

        <form
          className="m-6 grid gap-3.5 rounded-lg bg-[#dbeafd] p-6 text-[#24313a] max-[620px]:m-4 max-[620px]:p-5"
          onSubmit={handleSubmit}
        >
          <div className="grid grid-cols-2 gap-3 max-[620px]:grid-cols-1">
            <Field label="联系人" htmlFor="name">
              <input
                id="name"
                name="name"
                type="text"
                placeholder="请输入姓名"
                className={fieldClassName}
              />
            </Field>
            <Field label="电话" htmlFor="phone">
              <input
                id="phone"
                name="phone"
                type="tel"
                placeholder="请输入手机号"
                className={fieldClassName}
              />
            </Field>
          </div>
          <div className="grid grid-cols-2 gap-3 max-[620px]:grid-cols-1">
            <Field label="宠物类型" htmlFor="pet">
              <select id="pet" name="pet" className={fieldClassName}>
                <option>小型犬</option>
                <option>中大型犬</option>
                <option>猫咪</option>
                <option>其他</option>
              </select>
            </Field>
            <Field label="预约服务" htmlFor="service">
              <select id="service" name="service" className={fieldClassName}>
                <option>基础洗护</option>
                <option>精修造型</option>
                <option>皮毛护理</option>
                <option>到店评估</option>
              </select>
            </Field>
          </div>
          <Field label="备注" htmlFor="message">
            <textarea
              id="message"
              name="message"
              placeholder="例如：怕吹风、皮肤敏感、毛发打结、希望周末下午"
              className={`${fieldClassName} min-h-[92px] resize-y`}
            />
          </Field>
          <button
            type="submit"
            className="inline-flex min-h-11 items-center justify-center rounded-lg bg-[#196b69] px-[18px] font-bold text-white shadow-[0_12px_24px_rgba(25,107,105,0.2)]"
          >
            {submitLabel}
          </button>
        </form>
      </div>
    </div>
  );
}

const fieldClassName =
  "min-h-[46px] w-full rounded-lg border border-[#24313a24] bg-white px-3 py-2.5 font-[inherit] text-[#24313a]";

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <div className="grid gap-1.5">
      <label className="text-sm font-bold" htmlFor={htmlFor}>
        {label}
      </label>
      {children}
    </div>
  );
}

function SectionHead({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="mb-7 flex items-end justify-between gap-6 max-[900px]:grid">
      <h2 className="m-0 text-[clamp(30px,4vw,48px)] font-extrabold leading-[1.1]">
        {title}
      </h2>
      <p className="m-0 max-w-[520px] text-[#667782]">{description}</p>
    </div>
  );
}

function Footer() {
  return (
    <footer className="border-t border-[#24313a24] bg-white py-7 text-[#667782]">
      <div className="mx-auto flex w-full max-w-[1160px] px-4 flex-wrap justify-between gap-[18px]">
        <span>© 2026 毛茸茸宠物洗护店</span>
        <span>宠物洗护 · 造型修剪 · 皮毛护理</span>
      </div>
    </footer>
  );
}

export default function Home() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const modalHasOpened = useRef(false);

  function openBooking() {
    modalHasOpened.current = true;
    setIsBookingOpen(true);
  }

  function closeBooking() {
    setIsBookingOpen(false);
  }

  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (!modalHasOpened.current) {
        openBooking();
      }
    }, 3000);

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        closeBooking();
      }
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <>
      <Header onOpenBooking={openBooking} />
      <main id="top">
        <HeroCarousel onOpenBooking={openBooking} />
        <Services />
        <Process />
        <Pricing />
        <ReviewsCarousel />
        <ContactStrip />
      </main>
      <BookingModal isOpen={isBookingOpen} onClose={closeBooking} />
      <Footer />
    </>
  );
}
