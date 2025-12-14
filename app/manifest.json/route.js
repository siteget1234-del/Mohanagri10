// PWA manifest route
export async function GET() {
  const manifest = {
    name: 'मोहन ॲग्री बिज़नेस सेंटर',
    short_name: 'मोहन ॲग्री बिज़नेस',
    description: 'कृषी उत्पादने, बियाणे, खते, संरक्षण साधने - पुंगनूर – तिरुपति रोड, चोडेपल्ले, जि. चित्तूर, आंध्र प्रदेश',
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
