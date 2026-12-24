---
layout: page
title: About
permalink: /about/
---
<style>
.about-intro {
  display: flex;
  align-items: flex-start;
  gap: 2rem;
  max-width: 850px;
  margin: 0 auto;
}
.about-photo {
  display: block;
  width: 300px;
  height: auto;
  flex: 0 0 300px;
  object-fit: cover;
  border-radius: 12px;
}
.about-copy { min-width: 0; }
.about-copy h2:first-child { margin-top: 0; }
@media (max-width: 600px) {
  .about-intro { flex-direction: column; gap: 1.5rem; }
  .about-photo { width: min(250px, 100%); height: auto; aspect-ratio: 1; flex-basis: auto; align-self: center; }
}
.post-header {
  display: none;
}
</style>

<div class="about-intro">
  <img class="about-photo" src="/assets/about.jpg" alt="Steven" />
  <div class="about-copy">
    <h2>Hi, I'm Steven.</h2>
    <p>I’m a software developer, husband, and dad living in Ottawa, Canada. I write about the things I’m figuring out along the way: work and career, family, books, running, and building a life between cultures.</p>
    <p>This blog is for friends who enjoy honest, thoughtful notes on growing up, making choices, and finding balance. You don’t need to be a developer to feel at home here.</p>

    <h2>欢迎来看我的博客！</h2>
    <p>我住在加拿大渥太华，是一名程序员，也是一位丈夫和爸爸。平时会写写工作和职业，也记下家庭、读书、跑步这些生活里的事，还有在不同文化之间生活的一些感受。</p>
    <p>这个博客主要分享给身边的朋友们，聊聊成长、选择，还有怎么在生活里找到平衡。完全不用懂编程，随便逛逛就好。</p>
  </div>
</div>
