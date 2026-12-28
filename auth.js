(function () {
  var URL_DU_AN = 'https://ueqmdncdbrdhycarcytu.supabase.co';
  var KHOA = 'sb_publishable_ysFvalMfbL8bD-KyOgz10A_roCSv3vQ';
  var root = document.documentElement;
  root.style.visibility = 'hidden';

  function token() {
    try { return sessionStorage.getItem('ffg_token'); } catch (e) { return null; }
  }
  function out() {
    try { sessionStorage.removeItem('ffg_token'); } catch (e) {}
    location.replace('index.html');
  }
  function headers() {
    return { apikey: KHOA, Authorization: 'Bearer ' + token() };
  }
  async function check() {
    if (!token()) return out();
    try {
      var res = await fetch(URL_DU_AN + '/rest/v1/profiles?select=role', { headers: headers() });
      if (res.status === 401 || res.status === 403) return out();
      if (!res.ok) throw new Error(res.status);
      var rows = await res.json();
      if (!rows[0] || rows[0].role !== 'owner') return out();
      root.style.visibility = '';
    } catch (e) {
      document.body.innerHTML = '<p style="padding:24px;font-size:18px">Không kiểm tra được đăng nhập. Hãy kiểm tra mạng rồi tải lại trang.</p>';
      root.style.visibility = '';
    }
  }
  document.addEventListener('DOMContentLoaded', function () {
    var link = document.getElementById('logout');
    if (link) link.addEventListener('click', async function (e) {
      e.preventDefault();
      try { await fetch(URL_DU_AN + '/auth/v1/logout', { method: 'POST', headers: headers() }); } catch (err) {}
      out();
    });
    check();
  });
  window.addEventListener('pageshow', function (e) { if (e.persisted) location.reload(); });
})();
