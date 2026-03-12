/**
 * ============================================================
 * ANIMAGENT — 复古落地页交互脚本
 * 功能：矩阵风格代码雨动画 + 按 Enter 键触发 logo 动画重置
 * ============================================================
 */

(function () {
  /* 使用严格模式，避免未声明变量等常见错误 */
  'use strict';

  /* 获取页面上 id 为 pixelRain 的容器元素，此处作为“代码雨”挂载容器使用 */
  const rain = document.getElementById('pixelRain');
  /* 若页面没有该元素（例如脚本被单独运行），则直接退出，避免报错 */
  if (!rain) return;

  /* 定义一组用于构成“代码雨”的字符：数字、英文字母以及部分片假名和符号，营造类似《黑客帝国》的感觉 */
  const charset = '01アイウエオカキサシZXCVBNM$#@*/=+-';

  /**
   * 生成一段指定长度的“竖排代码串”
   * 实现思路：从 charset 中随机取字符，每个字符后面加一个换行符 \\n，
   * 在 CSS 中配合 white-space: pre，使其按多行文本垂直排布。
   */
  function makeColumnText(length) {
    /* 初始化结果字符串为空 */
    let result = '';
    /* 循环 length 次，每次拼接一个随机字符和一个换行符 */
    for (let i = 0; i < length; i++) {
      /* 从 charset 中随机取出一个字符 */
      const ch = charset.charAt(Math.floor(Math.random() * charset.length));
      /* 累加到结果字符串，并加上换行符让其在视觉上“往下排一格” */
      result += ch + '\n';
    }
    /* 返回构造好的整列字符 */
    return result;
  }

  /**
   * 创建并投放一整列“代码雨”
   * 每一列是一个 div.matrix-column，内部是多行字符，通过 CSS 动画从屏幕上方向下滚动。
   */
  function spawnColumn() {
    /* 创建一个 div 元素作为单独的一列代码雨 */
    const col = document.createElement('div');
    /* 使用 matrix-column 样式类，具体视觉效果在 CSS 中定义 */
    col.className = 'matrix-column';

    /* 随机选择一个水平位置（0~100 vw），作为该列的 x 轴位置 */
    const x = Math.random() * 100;
    col.style.left = x + 'vw';

    /* 为每一列设置不同的动画时长（5~11 秒），让各列落下速度有快有慢，更自然 */
    const duration = 5 + Math.random() * 6;
    /* 将动画时长写入 CSS 变量 --dur，供 matrix-fall 动画使用 */
    col.style.setProperty('--dur', duration + 's');

    /* 为该列生成 12~27 行不等的字符，避免所有列高度一致显得生硬 */
    const len = 12 + Math.floor(Math.random() * 16);
    /* 设置文本内容，包含多行字符，通过 CSS 的 white-space: pre 实现竖排效果 */
    col.textContent = makeColumnText(len);

    /* 将该列追加到代码雨容器中，使其开始参与渲染与动画 */
    rain.appendChild(col);

    /* 在动画结束后（略多于 duration）从 DOM 中移除该节点，避免累积过多元素导致卡顿 */
    setTimeout(function () {
      col.remove();
    }, (duration + 1) * 1000);
  }

  /**
   * 启动阶段：先铺一批基础列，让屏幕尽快被代码填满
   * 做法：连续调度 spawnColumn，每列之间间隔约 120ms，形成逐步填充的效果。
   */
  const baseColumns = 32;
  for (let i = 0; i < baseColumns; i++) {
    setTimeout(spawnColumn, i * 120);
  }

  /**
   * 持续阶段：以固定频率追加新的代码列
   * 每 150ms 追加一列，保证屏幕上总会有“非常非常多”的代码在掠过。
   */
  setInterval(spawnColumn, 150);

  /* 给整个 body 绑定键盘按下事件，用于监听用户按键 */
  document.body.addEventListener('keydown', function (e) {
    /* 仅当按下的是 Enter 键时执行下面的逻辑 */
    if (e.key === 'Enter') {
      /* 获取页面上 class 为 logo 的标题元素（即 ANIMAGENT 文字） */
      const logo = document.querySelector('.logo');
      /* 若找到该元素再操作，避免在 DOM 未就绪或元素不存在时报错 */
      if (logo) {
        /* 先清空 logo 的动画，制造“卡顿一下”的反馈感 */
        logo.style.animation = 'none';
        /* 约 100ms 后重新加上原来的发光+浮动动画，形成“重新开始”的视觉效果 */
        setTimeout(function () {
          logo.style.animation = 'glow-pulse 2s ease-in-out infinite, float 6s ease-in-out infinite';
        }, 100);
      }
    }
  });
})();
