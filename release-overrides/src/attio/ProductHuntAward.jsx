import React from 'react';
import {ArrowRight, ArrowUpRight} from 'lucide-react';
import './product-hunt-award.css';

const award = {
  badge: '/assets/logos/product-hunt-daily-1.png',
  evidence: 'https://www.producthunt.com/products/hemory/awards',
  launch: 'https://www.producthunt.com/products/hemory?launch=hemory',
};

export default function ProductHuntAward({locale, compact = false, onOpen}) {
  const zh = locale === 'zh';
  if (compact) return (
    <a className="ph-highlight" href="#case-hemory" onClick={onOpen}>
      <img src={award.badge} width="32" height="35" alt=""/>
      <span><strong>{zh ? 'Hemory · Product Hunt 日榜第一' : 'Hemory · #1 Product of the Day'}</strong>
        <small>{zh ? '独立负责本次发布 · 查看案例' : 'Independently owned the launch · View case'}</small></span>
      <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true"/>
    </a>
  );

  return (
    <section className="ph-award" aria-labelledby="ph-award-title">
      <a className="ph-award-badge" href={award.evidence} target="_blank" rel="noreferrer"
        aria-label={zh ? '查看 Product Hunt 官方获奖记录（新窗口）' : 'View the official Product Hunt award (new tab)'}>
        <img src={award.badge} width="64" height="70" loading="lazy" alt={zh ? 'Product Hunt 日榜第一官方徽章' : 'Official Product Hunt daily #1 badge'}/>
        <span>Product Hunt</span><strong>{zh ? '日榜第一' : '#1 of the day'}</strong>
      </a>
      <div className="ph-award-copy">
        <p className="ph-award-meta">{zh ? '产品发布成果' : 'PRODUCT LAUNCH'}<span aria-hidden="true">·</span><time dateTime="2026-09-26">{zh ? '2026 年 9 月 26 日' : 'September 26, 2026'}</time></p>
        <h3 id="ph-award-title">{zh ? <>Hemory 获得 Product Hunt <span>日榜第一</span></> : 'Hemory ranked #1 Product of the Day'}</h3>
        <p className="ph-award-description">{zh ? '我独立负责 Hemory 的本次 Product Hunt 发布，产品最终获得当日日榜第一。' : 'I independently managed Hemory’s Product Hunt launch. The product finished as #1 Product of the Day.'}</p>
        <a className="ph-award-link" href={award.launch} target="_blank" rel="noreferrer">{zh ? '查看 Product Hunt 发布页' : 'View the Product Hunt launch'}<ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true"/></a>
      </div>
    </section>
  );
}
