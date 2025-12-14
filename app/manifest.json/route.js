// PWA manifest route
export async function GET() {
  const manifest = {
    name: 'మోహన్ అగ్రి బిజినెస్ సెంటర్',
    short_name: 'మోహన్ అగ్రి బిజినెస్',
    description: 'వ్యవసాయ ఉత్పత్తులు, విత్తనాలు, ఎరువులు, రక్షణ సాధనాలు - పుంగనూర్ – తిరుపతి రోడ్, చోడేపల్లె, జి. చిత్తూర్, ఆంధ్ర ప్రదేశ్',
    start_url: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#177B3B',
    icons: [
      {
        src: '/android-chrome-192x192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/android-chrome-512x512.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  };

  return Response.json(manifest);
}
