et body = `
<!DOCTYPE html>
<html>
<head>
<title>dadu online - Penelusuran</title>
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<style>
  html, body { 
    margin: 0; 
    padding: 0; 
    height: 100%; 
    background: transparent !important; 
    overflow: hidden;
  }
  /* Bagian atas tetap Putih (tidak tembus pandang) agar jam bersih */
  .safe-area-top {
    height: env(safe-area-inset-top);
    background: #ffffff;
    width: 100%;
    position: fixed;
    top: 0;
    z-index: 999;
  }
  iframe {
    width: 100vw;
    height: 135vh; /* Tinggi dilebihkan agar meluber ke bawah (efek tembus) */
    border: 0;
    display: block;
    background: transparent !important;
    position: absolute;
    top: 0;
    left: 0;
  }
</style>
</head>
<body>
<div class="safe-area-top"></div>
<iframe src="https://karduscosmos.com/index.php"></iframe>
</body>
</html>
`;

$done({ body });