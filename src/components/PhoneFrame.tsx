import type { ReactNode } from "react";

// 휴대폰 모양 틀. 화면 안쪽 내용은 children으로 받습니다.
export function PhoneFrame({ title, children, className = "" }: { title: ReactNode; children?: ReactNode; className?: string }) {
  return (
    <div className={`phone ${className}`}>
      <div className="phone-screen">
        <div className="phone-status">
          <span>9:41</span>
          <span className="phone-notch" />
          <span>100%</span>
        </div>
        <div className="phone-title">{title}</div>
        {children}
      </div>
    </div>
  );
}
