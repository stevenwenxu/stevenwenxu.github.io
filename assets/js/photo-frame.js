document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.post-content img').forEach((image) => {
    if (image.closest('.photo-frame')) return;

    const figure = image.closest('figure');
    let frame;
    if (figure) {
      frame = figure;
      frame.classList.add('photo-frame');
      const caption = frame.querySelector('figcaption');
      if (caption) {
        frame.classList.add('has-caption');
        caption.classList.add('photo-frame-caption');
      }
    } else {
      frame = document.createElement('span');
      frame.className = 'photo-frame';
      image.before(frame);
      frame.append(image);
    }
    image.draggable = false;
  });

  const setPressed = (frame, pressed) => frame.classList.toggle('is-pressed', pressed);
  const clearPressedFrames = () => {
    document.querySelectorAll('.photo-frame.is-pressed').forEach((frame) => setPressed(frame, false));
  };

  document.addEventListener('pointerdown', (event) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    const frame = event.target.closest('.photo-frame');
    if (!frame) return;
    setPressed(frame, true);
  });

  document.addEventListener('pointerup', clearPressedFrames);

  document.addEventListener('pointercancel', (event) => {
    if (event.pointerType === 'touch') return;
    clearPressedFrames();
  });

  window.addEventListener('touchend', (event) => {
    if (event.touches.length !== 0) return;
    clearPressedFrames();
  }, true);

  window.addEventListener('blur', clearPressedFrames);
});
