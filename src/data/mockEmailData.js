// src/data/mockEmailData.js

const mockEmailData = {
  templateKey: 'ocean-festival-template',
  blocks: [
    {
      type: 'MailHeader',
      content: {
        title: 'Deniz Festivali 2025',
        leftImage: {
          src: 'https://cdn-icons-png.flaticon.com/512/7614/7614041.png',
          alt: 'Festival Logo'
        },
        rightImage: {
          src: 'https://cdn-icons-png.flaticon.com/512/5968/5968764.png',
          alt: 'Sponsor Logo'
        },
        backgroundColor: '#8ecae6', // Ocean 1
        titleColor: '#023047' // Ocean 3
      }
    },
    {
      type: 'MailContentText',
      content: {
        sectionBgColor: '#ffffff',
        title: 'Mavi Dünyaya Hoş Geldiniz!',
        text: 'Değerli Katılımcımız,<br/><br/>Deniz Festivali 2025\'e gösterdiğiniz ilgi için teşekkür ederiz. Bu özel etkinlikte deniz ekosisteminin korunması ve sürdürülebilir okyanus yaşamı hakkında birçok aktivite sizi bekliyor.<br/><br/>Festival boyunca uzman konuşmacılar, interaktif atölyeler ve deniz temalı sergiler ile dolu bir program hazırladık.',
        alignments: {
          title: 'center',
          text: 'left'
        },
        styles: {
          title: {
            fontSize: '24px',
            fontWeight: 'bold',
            color: '#023047' // Ocean 3
          },
          text: {
            fontSize: '16px',
            fontWeight: 'normal',
            color: '#219ebc' // Ocean 2
          }
        }
      }
    },
    {
      type: 'MailImage',
      content: {
        variant: 'fullWidth',
        sectionBgColor: '#8ecae6', // Ocean 1
        items: [
          {
            src: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54',
            alt: 'Deniz Manzarası'
          }
        ],
        globalTitle: 'Muhteşem Deniz Manzarası',
        globalDescription: 'Festival alanından muhteşem bir manzara sizi bekliyor.'
      }
    },
    {
      type: 'MailContentText',
      content: {
        sectionBgColor: '#ffffff',
        title: 'Program Detayları',
        text: '<strong>Tarih:</strong> 15-18 Ağustos 2025<br/><strong>Yer:</strong> İzmir Kordon, Sahil Etkinlik Alanı<br/><strong>Saat:</strong> 10:00 - 22:00<br/><br/>Festivalimizde katılabileceğiniz etkinlikler arasında deniz biyoloğu söyleşileri, sürdürülebilir balıkçılık atölyeleri ve çocuklar için özel aktiviteler bulunmaktadır.',
        alignments: {
          title: 'left',
          text: 'left'
        },
        styles: {
          title: {
            fontSize: '20px',
            fontWeight: 'bold',
            color: '#023047' // Ocean 3
          },
          text: {
            fontSize: '16px',
            fontWeight: 'normal',
            color: '#219ebc' // Ocean 2
          }
        }
      }
    },
    {
      type: 'MailImage',
      content: {
        variant: 'twoColumn',
        sectionBgColor: '#ffffff',
        items: [
          {
            src: 'https://images.unsplash.com/photo-1533713692156-f70938dc0d54',
            alt: 'Atölye Çalışması',
            title: 'Deniz Kabukları Atölyesi',
            description: 'Çocuklar için eğlenceli aktiviteler'
          },
          {
            src: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789',
            alt: 'Balık Türleri',
            title: 'Akdeniz Balık Türleri',
            description: 'Ekolojik denge ve sürdürülebilirlik'
          }
        ]
      }
    },
    {
      type: 'MailImage',
      content: {
        variant: 'threeTight',
        sectionBgColor: '#e9f5fb', // Açık mavi
        items: [
          {
            src: 'https://images.unsplash.com/photo-1540206351-d6465b3ac5c1',
            alt: 'Sahil Temizliği',
            title: 'Sahil Temizlik Etkinliği',
            description: 'Hep birlikte denizlerimizi koruyalım'
          },
          {
            src: 'https://images.unsplash.com/photo-1582967788606-a171c1080cb0',
            alt: 'Söyleşi',
            title: 'Uzman Söyleşileri',
            description: 'Deniz biyologları ile interaktif oturumlar'
          },
          {
            src: 'https://images.unsplash.com/photo-1597131628347-c056deadf98f',
            alt: 'Yemek Atölyesi',
            title: 'Deniz Ürünleri Workshop',
            description: 'Sürdürülebilir deniz ürünleri pişirme teknikleri'
          }
        ]
      }
    },
    {
      type: 'MailButton',
      content: {
        text: 'Festival Programını İncele',
        url: 'https://example.com/deniz-festivali-program',
        align: 'center',
        backgroundColor: '#023047', // Ocean 3
        textColor: '#ffffff',
        sectionBgColor: '#ffffff',
        styles: {
          fontSize: '16px',
          fontWeight: 'bold'
        }
      }
    },
    {
      type: 'MailImage',
      content: {
        variant: 'fourGrid',
        sectionBgColor: '#8ecae6', // Ocean 1
        items: [
          {
            src: 'https://images.unsplash.com/photo-1534766555764-ce878a5e3a2b',
            alt: 'Dalış'
          },
          {
            src: 'https://images.unsplash.com/photo-1596464716127-f2a82984de30',
            alt: 'Plaj'
          },
          {
            src: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5',
            alt: 'Sualtı'
          },
          {
            src: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e',
            alt: 'Kumsal'
          }
        ],
        globalTitle: 'Festival Görsel Galerisi',
        globalDescription: 'Geçen seneki etkinliklerden kareler'
      }
    },
    {
      type: 'MailContentText',
      content: {
        sectionBgColor: '#ffffff',
        title: 'Konaklama Tavsiyeleri',
        text: 'Festival alanına yakın otel ve konaklama seçenekleri için <a href="https://example.com/konaklama" style="color:#fb8500;">buraya tıklayın</a>. Erken rezervasyon yaptırmanızı öneririz, çünkü festival döneminde bölgemiz yoğun ilgi görmektedir.',
        alignments: {
          title: 'center',
          text: 'center'
        },
        styles: {
          title: {
            fontSize: '18px',
            fontWeight: 'bold',
            color: '#023047' // Ocean 3
          },
          text: {
            fontSize: '15px',
            fontWeight: 'normal',
            color: '#219ebc' // Ocean 2
          }
        }
      }
    },
    {
      type: 'MailButton',
      content: {
        text: 'Hemen Bilet Al',
        url: 'https://example.com/bilet-satin-al',
        align: 'center',
        backgroundColor: '#fb8500', // Ocean 5
        textColor: '#ffffff',
        sectionBgColor: '#ffffff',
        styles: {
          fontSize: '18px',
          fontWeight: 'bold'
        }
      }
    },
    {
      type: 'MailFooter',
      content: {
        address: 'Deniz Festivali 2025 Organizasyonu, Kordon Caddesi No:123, Konak / İzmir',
        unsubscribeUrl: 'https://example.com/unsubscribe',
        socialLinks: {
          instagram: 'https://instagram.com/denizfestivali',
          facebook: 'https://facebook.com/denizfestivali',
          twitter: 'https://twitter.com/denizfestivali',
          tiktok: 'https://tiktok.com/denizfestivali'
        },
        backgroundColor: '#8ecae6', // Ocean 1
        textColor: '#023047', // Ocean 3
        styles: {
          fontSize: '13px'
        }
      }
    }
  ]
};

export default mockEmailData;