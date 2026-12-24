---
layout: page
title: About
permalink: /about/
---
<style>
@import url("https://fonts.googleapis.com/css2?family=Kalam:wght@400&display=swap");
.about-intro {
  display: flex;
  align-items: flex-start;
  gap: 2rem;
  max-width: 850px;
  margin: 0 auto;
}
.about-photo-frame {
  position: relative;
  display: block;
  box-sizing: border-box;
  width: 300px;
  flex: 0 0 300px;
  padding: 12px 12px 40px;
  border: 1px solid #e8e6df;
  background-color: #f7f6f1;
  background-image: repeating-linear-gradient(0deg, rgb(80 78 70 / 2%) 0 1px, transparent 1px 4px), linear-gradient(135deg, #fdfcf9, #f1f0ea);
  box-shadow: 0 6px 18px rgb(42 40 35 / 18%);
  transform: rotate(-1deg);
  transition: transform 180ms ease;
}
.about-photo-frame img {
  display: block;
  width: 100%;
  height: auto;
  object-fit: cover;
  -webkit-touch-callout: none;
  -webkit-user-select: none;
  user-select: none;
  -webkit-user-drag: none;
}
.about-photo-caption {
  position: absolute;
  right: 10px;
  bottom: 8px;
  left: 10px;
  color: #5d5b55;
  font-family: "Kalam", cursive;
  font-size: 0.78rem;
  font-weight: 400;
  text-align: center;
}
@media (hover: hover) {
  .about-photo-frame:hover { transform: rotate(2deg); }
}
.about-photo-frame.is-pressed { transform: rotate(2deg); }
.about-copy { min-width: 0; }
.about-copy h2:first-child { margin-top: 0; }
@media (max-width: 600px) {
  .about-intro { flex-direction: column; gap: 1.5rem; }
  .about-photo-frame { width: min(274px, 100%); flex-basis: auto; align-self: center; }
  .about-photo-frame img { aspect-ratio: 1; }
}
@media (prefers-reduced-motion: reduce) {
  .about-photo-frame { transition: none; }
}
.post-header {
  display: none;
}
</style>

<div class="about-intro">
  <div class="about-photo-frame">
    <img src="/assets/about.jpg" alt="" draggable="false" />
    <span class="about-photo-caption">2022 Toronto Waterfront Marathon</span>
  </div>
  <div class="about-copy">
    <h2>Hi, I'm Steven.</h2>
    <p>I’m a software developer, husband, and dad living in Ottawa, Canada. I write about the things I’m figuring out along the way: work and career, family, books, running, and building a life between cultures.</p>
    <p>This blog is for friends who enjoy honest, thoughtful notes on growing up, making choices, and finding balance. You don’t need to be a developer to feel at home here.</p>

    <h2>欢迎来看我的博客！</h2>
    <p>我住在加拿大渥太华，是一名程序员，也是一位丈夫和爸爸。平时会写写工作和职业，也记下家庭、读书、跑步这些生活里的事，还有在不同文化之间生活的一些感受。</p>
    <p>这个博客主要分享给身边的朋友们，聊聊成长、选择，还有怎么在生活里找到平衡。完全不用懂编程，随便逛逛就好。</p>
  </div>
</div>

<script>
document.querySelectorAll('.about-photo-frame').forEach((frame) => {
  const setPressed = (pressed) => {
    frame.classList.toggle('is-pressed', pressed);
  };

  frame.addEventListener('pointerdown', () => setPressed(true));
  frame.addEventListener('pointerup', () => setPressed(false));
  frame.addEventListener('pointercancel', (event) => {
    if (event.pointerType !== 'touch') setPressed(false);
  });
  window.addEventListener('touchend', (event) => {
    if (event.touches.length === 0) setPressed(false);
  }, true);
  window.addEventListener('blur', () => setPressed(false));
});
</script>
