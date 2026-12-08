/* Shared by the public site and its editor. Drive permissions stay unchanged. */
globalThis.SiteMedia = (() => {
  const safe = value => {
    const u = String(value || '').trim();
    return /^(https?:\/\/|mailto:|assets\/|photos\/|\.\/|#)/i.test(u) ? u : '#';
  };
  const driveId = value => {
    try {
      const u = new URL(value);
      if (u.protocol !== 'https:' || u.hostname !== 'drive.google.com') return null;
      const id = u.pathname.match(/^\/file\/d\/([\w-]+)(?:\/|$)/)?.[1]
        || (/^\/(?:open|uc)$/.test(u.pathname) ? u.searchParams.get('id') : null);
      return id && /^[\w-]+$/.test(id) ? id : null;
    } catch { return null; }
  };
  const image = value => {
    const id = driveId(value);
    return id ? 'https://drive.google.com/thumbnail?id=' + id + '&sz=w2000' : safe(value);
  };
  const embed = value => {
    const id = driveId(value);
    if (id) return 'https://drive.google.com/file/d/' + id + '/preview';
    try {
      const u = new URL(value), host = u.hostname.replace(/^www\./, '');
      let video;
      if (host === 'youtu.be') video = u.pathname.split('/')[1];
      if (host === 'youtube.com' || host === 'm.youtube.com') video = u.searchParams.get('v') || u.pathname.match(/^\/(?:shorts|embed)\/([\w-]+)/)?.[1];
      if (video && /^[\w-]{6,}$/.test(video)) return 'https://www.youtube.com/embed/' + video;
      if (host === 'vimeo.com' && /^\/\d+\/?$/.test(u.pathname)) return 'https://player.vimeo.com/video/' + u.pathname.split('/')[1];
      if (host === 'bilibili.com' && (video = u.pathname.match(/^\/video\/(BV[\w]+)/)?.[1])) return 'https://player.bilibili.com/player.html?bvid=' + video + '&autoplay=0';
    } catch {}
    return null;
  };
  return { safe, driveId, image, embed };
})();
