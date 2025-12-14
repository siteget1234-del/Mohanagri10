'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Head from 'next/head';
import { ChevronLeft, MapPin, Phone, Clock, Award, Users, Leaf, Truck, ShoppingCart } from 'lucide-react';
import { supabase } from '@/lib/supabase';

export default function AboutUs() {
  const [shopData, setShopData] = useState(null);

  useEffect(() => {
    fetchShopData();
  }, []);

  const fetchShopData = async () => {
    try {
      const { data, error } = await supabase
        .from('shop_data')
        .select('*')
        .order('updated_at', { ascending: false })
        .limit(1)
        .single();

      if (error) throw error;
      if (data) {
        setShopData(data);
      }
    } catch (error) {
      console.error('Error fetching shop data:', error);
    }
  };

  return (
    <>
      {/* SEO Meta Tags */}
      <Head>
        <title>మా గురించి - మోహన్ అగ్రి బిజినెస్ సెంటర్ | చోడేపల్లె చిత్తూర్</title>
        <meta name="description" content="మోహన్ అగ్రి బిజినెస్ సెంటర్ - పుంగనూర్ – తిరుపతి రోడ్, చోడేపల్లె, జి. చిత్తూర్, ఆంధ్ర ప్రదేశ్ లో విశ్వసనీయ వ్యవసాయ సేవా కేంద్రం. విత్తనాలు, ఎరువులు, పోషణ, రక్షణ సాధనాలు మరియు హార్డ్‌వేర్ ఉత్పత్తులు అందుబాటులో ఉన్నాయి. రైతుల కోసం విశ్వసనీయ భాగస్వామి." />
        <meta name="keywords" content="మోహన్ అగ్రి బిజినెస్ సెంటర్, చోడేపల్లె, పుంగనూర్, తిరుపతి, చిత్తూర్, వ్యవసాయ ఉత్పత్తులు, విత్తనాలు, ఎరువులు, పురుగుమందులు, వ్యవసాయ సాధనాలు, ఆంధ్ర ప్రదేశ్" />
        <meta property="og:title" content="మా గురించి - మోహన్ అగ్రి బిజినెస్ సెంటర్" />
        <meta property="og:description" content="మోహన్ అగ్రి బిజినెస్ సెంటర్ - పుంగనూర్ – తిరుపతి రోడ్, చోడేపల్లె, జి. చిత్తూర్, ఆంధ్ర ప్రదేశ్ లో విశ్వసనీయ వ్యవసాయ సేవా కేంద్రం" />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="/about" />
      </Head>

      {/* JSON-LD Structured Data for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            "name": "మోహన్ అగ్రి బిజినెస్ సెంటర్",
            "description": "వ్యవసాయ ఉత్పత్తులు, విత్తనాలు, ఎరువులు, రక్షణ సాధనాలు మరియు హార్డ్‌వేర్ అందుబాటులో ఉన్నాయి",
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "పుంగనూర్ – తిరుపతి రోడ్, చోడేపల్లె",
              "addressLocality": "చిత్తూర్",
              "addressRegion": "ఆంధ్ర ప్రదేశ్",
              "postalCode": "517257",
              "addressCountry": "IN"
            },
            "telephone": shopData?.shop_number ? `+91${shopData.shop_number}` : "+919440559244",
            "openingHours": ["Mo-Sa 09:00-19:00", "Su 09:00-13:00"],
            "priceRange": "₹₹",
            "url": typeof window !== 'undefined' ? window.location.origin : "",
            "image": typeof window !== 'undefined' ? `${window.location.origin}/logo.png` : "",
            "aggregateRating": {
              "@type": "AggregateRating",
              "ratingValue": "4.8",
              "reviewCount": "100"
            }
          })
        }}
      />

      <div className="min-h-screen bg-gradient-to-b from-emerald-50 to-white">
        {/* Header */}
        <header className="bg-gradient-to-r from-[#177B3B] to-[#01582E] text-white sticky top-0 z-50 shadow-lg">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center space-x-3">
              <Link 
                href="/"
                className="flex items-center space-x-2 hover:bg-white/10 px-3 py-2 rounded-xl transition bg-white/5 backdrop-blur-sm"
              >
                <ChevronLeft className="w-5 h-5" />
                <span>హోమ్</span>
              </Link>
              <h1 className="text-lg font-bold">మా గురించి</h1>
            </div>
          </div>
        </header>

        <div className="container mx-auto px-4 py-8 max-w-4xl">
          {/* Hero Section */}
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden mb-8">
            <div className="bg-gradient-to-r from-[#177B3B] to-[#01582E] text-white p-8 text-center">
              <h1 className="text-3xl md:text-4xl font-bold mb-3">
                మోహన్ అగ్రి బిజినెస్ సెంటర్
              </h1>
              <p className="text-xl md:text-2xl text-white/90 mb-2">
                పుంగనూర్ – తిరుపతి రోడ్, చోడేపల్లె
              </p>
              <p className="text-lg text-white/80">
                జి. చిత్తూర్, ఆంధ్ర ప్రదేశ్ – 517257
              </p>
            </div>

            <div className="p-8">
              {/* Introduction */}
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
                  <Leaf className="w-7 h-7 text-[#177B3B] mr-2" />
                  మా లక్ష్యం
                </h2>
                <p className="text-gray-700 leading-relaxed text-lg mb-4">
                  మోహన్ అగ్రి బిజినెస్ సెంటర్ పుంగనూర్ – తిరుపతి రోడ్, చోడేపల్లె, జి. చిత్తూర్, ఆంధ్ర ప్రదేశ్ లో అగ్రగామి మరియు విశ్వసనీయమైన వ్యవసాయ సేవా కేంద్రం. 
                  మేము రైతులకు అధిక నాణ్యత గల వ్యవసాయ ఉత్పత్తులను అందించడం ద్వారా వారి వ్యవసాయ వ్యాపారంలో విజయం సాధించడంలో సహాయం చేస్తాము.
                </p>
                <p className="text-gray-700 leading-relaxed text-lg">
                  రైతులకు అత్యుత్తమ విత్తనాలు, ఎరువులు, పోషణ, రక్షణ సాధనాలు మరియు ఆధునిక హార్డ్‌వేర్ 
                  ఉత్పత్తులను అందించడం ద్వారా వారి పంట ఉత్పత్తిని పెంచడం మరియు వ్యవసాయానికి మరింత లాభాలను అందించడం మా లక్ష్యం.
                </p>
              </div>

              {/* Services Section */}
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                  <ShoppingCart className="w-7 h-7 text-[#177B3B] mr-2" />
                  మా సేవలు మరియు ఉత్పత్తులు
                </h2>
                
                <div className="grid md:grid-cols-2 gap-4">
                  {/* Seed Products */}
                  <div className="bg-emerald-50 rounded-xl p-6 border-2 border-emerald-200">
                    <div className="flex items-center mb-3">
                      <div className="w-12 h-12 bg-emerald-600 rounded-full flex items-center justify-center mr-3">
                        <Leaf className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="text-xl font-bold text-gray-800">విత్తనాలు</h3>
                    </div>
                    <p className="text-gray-700">
                      ధృవీకరించబడిన మరియు అధిక దిగుబడి ఇచ్చే వివిధ రకాల వ్యవసాయ విత్తనాలు - కూరగాయల విత్తనాలు, 
                      ధాన్యం పంటలు, నూనె విత్తనాలు మొదలైనవి.
                    </p>
                  </div>

                  {/* Nutrition Products */}
                  <div className="bg-blue-50 rounded-xl p-6 border-2 border-blue-200">
                    <div className="flex items-center mb-3">
                      <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center mr-3">
                        <Leaf className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="text-xl font-bold text-gray-800">పోషణ</h3>
                    </div>
                    <p className="text-gray-700">
                      పంటల పోషణకు అవసరమైన ఎరువులు, సూక్ష్మ పోషకాలు, సేంద్రీయ ఎరువులు 
                      మరియు నేల మెరుగుపరిచే ఉత్పత్తులు.
                    </p>
                  </div>

                  {/* Protection Products */}
                  <div className="bg-red-50 rounded-xl p-6 border-2 border-red-200">
                    <div className="flex items-center mb-3">
                      <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center mr-3">
                        <Award className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="text-xl font-bold text-gray-800">రక్షణ</h3>
                    </div>
                    <p className="text-gray-700">
                      పురుగులు, వ్యాధులు మరియు కలుపు నియంత్రణ కోసం ప్రభావవంతమైన పురుగుమందులు, శిలీంద్ర నాశకాలు 
                      మరియు కలుపు నాశకాలు.
                    </p>
                  </div>

                  {/* Hardware Products */}
                  <div className="bg-orange-50 rounded-xl p-6 border-2 border-orange-200">
                    <div className="flex items-center mb-3">
                      <div className="w-12 h-12 bg-orange-600 rounded-full flex items-center justify-center mr-3">
                        <Truck className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="text-xl font-bold text-gray-800">హార్డ్‌వేర్</h3>
                    </div>
                    <p className="text-gray-700">
                      స్ప్రే యంత్రాలు, నీటి సరఫరా సాధనాలు, వ్యవసాయ సాధనాలు మరియు ఇతర అవసరమైన 
                      హార్డ్‌వేర్ పరికరాలు.
                    </p>
                  </div>
                </div>
              </div>

              {/* Why Choose Us */}
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                  <Award className="w-7 h-7 text-[#177B3B] mr-2" />
                  మమ్మల్ని ఎందుకు ఎంచుకోవాలి?
                </h2>

                <div className="space-y-4">
                  <div className="flex items-start space-x-4 bg-gray-50 rounded-xl p-4">
                    <div className="w-10 h-10 bg-emerald-600 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-white font-bold">✓</span>
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-800 text-lg mb-1">ప్రామాణికం మరియు విశ్వసనీయం</h3>
                      <p className="text-gray-700">
                        మేము ధృవీకరించబడిన మరియు అధిక నాణ్యత గల ఉత్పత్తులను మాత్రమే అందిస్తాము. రైతుల విశ్వాసమే మా బలం.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4 bg-gray-50 rounded-xl p-4">
                    <div className="w-10 h-10 bg-emerald-600 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-white font-bold">✓</span>
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-800 text-lg mb-1">సాంకేతిక మార్గదర్శకత్వం</h3>
                      <p className="text-gray-700">
                        ఉత్పత్తులతో పాటు మేము రైతులకు సరైన మార్గదర్శకత్వం మరియు సాంకేతిక సలహాలు అందిస్తాము.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4 bg-gray-50 rounded-xl p-4">
                    <div className="w-10 h-10 bg-emerald-600 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-white font-bold">✓</span>
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-800 text-lg mb-1">పోటీ ధరలు</h3>
                      <p className="text-gray-700">
                        మేము నాణ్యతతో రాజీ పడకుండా పోటీ ధరలలో ఉత్పత్తులను అందుబాటులో ఉంచుతాము.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4 bg-gray-50 rounded-xl p-4">
                    <div className="w-10 h-10 bg-emerald-600 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-white font-bold">✓</span>
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-800 text-lg mb-1">డెలివరీ సౌకర్యం</h3>
                      <p className="text-gray-700">
                        మీ ఇంటి వద్దకే ఉత్పత్తులను చేరవేయడానికి మేము డెలివరీ సౌకర్యాన్ని అందిస్తాము.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Contact Information */}
              <div className="bg-gradient-to-br from-emerald-50 to-blue-50 rounded-2xl p-8 border-2 border-emerald-200">
                <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                  <Phone className="w-7 h-7 text-[#177B3B] mr-2" />
                  సంప్రదింపు సమాచారం
                </h2>

                <div className="space-y-4">
                  <div className="flex items-start space-x-4">
                    <MapPin className="w-6 h-6 text-[#177B3B] flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-bold text-gray-800 mb-1">చిరునామా</h3>
                      <p className="text-gray-700 text-lg">
                        మోహన్ అగ్రి బిజినెస్ సెంటర్<br />
                        పుంగనూర్ – తిరుపతి రోడ్, చోడేపల్లె<br />
                        జి. చిత్తూర్<br />
                        ఆంధ్ర ప్రదేశ్ – 517257, భారతదేశం
                      </p>
                    </div>
                  </div>

                  {shopData?.shop_number && (
                    <div className="flex items-start space-x-4">
                      <Phone className="w-6 h-6 text-[#177B3B] flex-shrink-0 mt-1" />
                      <div>
                        <h3 className="font-bold text-gray-800 mb-1">ఫోన్</h3>
                        <a 
                          href={`tel:+91${shopData.shop_number}`}
                          className="text-[#177B3B] text-lg font-semibold hover:underline"
                        >
                          +91 {shopData.shop_number}
                        </a>
                      </div>
                    </div>
                  )}

                  <div className="flex items-start space-x-4">
                    <Clock className="w-6 h-6 text-[#177B3B] flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-bold text-gray-800 mb-1">పని సమయం</h3>
                      <p className="text-gray-700">
                        సోమవారం - శనివారం: 9:00 AM - 7:00 PM<br />
                        ఆదివారం: 9:00 AM - 1:00 PM
                      </p>
                    </div>
                  </div>
                </div>

                {/* CTA Buttons */}
                <div className="mt-8 grid md:grid-cols-2 gap-4">
                  <a
                    href={`https://wa.me/91${shopData?.shop_number}?text=${encodeURIComponent('నమస్కారం! నాకు ఉత్పత్తుల గురించి సమాచారం కావాలి.')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-green-500 hover:bg-green-600 text-white font-bold py-4 px-6 rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105 active:scale-95 flex items-center justify-center space-x-2"
                  >
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                    </svg>
                    <span>WhatsApp ద్వారా సంప్రదించండి</span>
                  </a>

                  <a
                    href={`tel:+91${shopData?.shop_number}`}
                    className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-4 px-6 rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105 active:scale-95 flex items-center justify-center space-x-2"
                  >
                    <Phone className="w-6 h-6" />
                    <span>ఇప్పుడు ఫోన్ చేయండి</span>
                  </a>
                </div>
              </div>

              {/* Commitment Section */}
              <div className="mt-8 text-center bg-gradient-to-r from-[#177B3B]/10 to-[#01582E]/10 rounded-2xl p-8 border-2 border-[#177B3B]/30">
                <Users className="w-16 h-16 text-[#177B3B] mx-auto mb-4" />
                <h2 className="text-2xl font-bold text-gray-800 mb-3">आमची वचनबद्धता</h2>
                <p className="text-gray-700 text-lg leading-relaxed">
                  मोहन ॲग्री बिज़नेस सेंटर - शेतकऱ्यांच्या समृद्धीसाठी तुमचा विश्वासू भागीदार!<br />
                  आम्ही शेतकऱ्यांच्या प्रत्येक गरजेची काळजी घेतो आणि त्यांच्या यशासाठी सतत प्रयत्नशील आहोत.
                </p>
              </div>
            </div>
          </div>

          {/* Back to Home Button */}
          <div className="text-center">
            <Link
              href="/"
              className="inline-flex items-center space-x-2 bg-gradient-to-r from-[#177B3B] to-[#01582E] hover:from-[#1a8e45] hover:to-[#016a37] text-white font-bold py-4 px-8 rounded-xl transition-all duration-200 shadow-xl hover:shadow-2xl transform hover:scale-105 active:scale-95"
            >
              <ChevronLeft className="w-5 h-5" />
              <span>హోమ్‌కు తిరిగి వెళ్లండి</span>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
