import { Product, Category, QA } from './types';

export const NAV_LINKS = [
  { name: 'Home', path: '/' },
  { name: 'Collections', path: '/collections' },
  { name: 'About', path: '/about' },
  { name: 'Contact', path: '/contact' },
];

export const CATEGORIES: Category[] = ['All', 'Sherwani', 'Indo Western', 'Koti Kurta', 'Jodhpuri', 'Blazer'];

export const CHATBOT_WELCOME_MESSAGE = "Hello there! I'm the SAJAN AI Assistant, your personal guide to our collections. I can help with questions about our products, services, or how to get in touch. Please select an option below to get started.";

export const CHATBOT_QA: QA[] = [
  {
    question: "What kind of products do you offer?",
    answer: "We offer a premium collection of ethnic menswear, including Sherwani, Indo Western, Koti Kurta, Jodhpuri, and Blazers. You can explore them all on our Collections page!"
  },
  {
    question: "Do you offer custom tailoring?",
    answer: "Yes, we do! We provide a bespoke custom tailoring service to ensure a perfect fit for your garment. It's one of our key features."
  },
  {
    question: "What are your business hours?",
    answer: "Our store is open from Monday to Saturday, 11:00 AM to 9:00 PM."
  },
  {
    question: "Where is your store located?",
    answer: "You can find us at: Sajan sherwani, Varachha Main Rd, Anjana Society, Adarsh Society, Ram Nagar, Hirabaugh, Surat, Gujarat 395006."
  },
  {
    question: "How can I contact you?",
    answer: "You can call or WhatsApp us at +91 78749 65120, or email us at akparmar7874@gmail.com. We'd love to hear from you!"
  }
];


export const PRODUCTS: Product[] = [
  // Sherwani
  { id: 48, category: 'Sherwani', imageUrl: 'https://res.cloudinary.com/dlaykkhkc/image/upload/v1760365883/WhatsApp_Image_2025-10-13_at_18.17.06_e2e04621_zvooa8.jpg' },
  { id: 49, category: 'Sherwani', imageUrl: 'https://res.cloudinary.com/dlaykkhkc/image/upload/v1760365884/WhatsApp_Image_2025-10-13_at_18.17.05_78e496e6_lh5uzs.jpg' },
  { id: 50, category: 'Sherwani', imageUrl: 'https://res.cloudinary.com/dlaykkhkc/image/upload/v1760365885/WhatsApp_Image_2025-10-13_at_18.18.53_d5c99b74_li4gaz.jpg' },
  { id: 51, category: 'Sherwani', imageUrl: 'https://res.cloudinary.com/dlaykkhkc/image/upload/v1760365879/bd3e4051b8e2350b518c05e868998546_ic25sk.jpg' },
  { id: 52, category: 'Sherwani', imageUrl: 'https://res.cloudinary.com/dlaykkhkc/image/upload/v1760365877/21c5b257e9871fae6249dd931e4f947c_cty3gr.jpg' },
  { id: 53, category: 'Sherwani', imageUrl: 'https://res.cloudinary.com/dlaykkhkc/image/upload/v1760365878/e0b881491fcae11d115c1781e253f735_wvkhea.jpg' },
  { id: 54, category: 'Sherwani', imageUrl: 'https://res.cloudinary.com/dlaykkhkc/image/upload/v1760365875/10aeecdb405c1f0c5f9b98875a4be2d6_dnrmhk.jpg' },
  { id: 55, category: 'Sherwani', imageUrl: 'https://res.cloudinary.com/dlaykkhkc/image/upload/v1760365874/6cc3ff362b3e3cabfd59505a728e822f_eopv96.jpg' },
  { id: 56, category: 'Sherwani', imageUrl: 'https://res.cloudinary.com/dlaykkhkc/image/upload/v1760365874/607977a626f6bbc50df180dd507d5b90_kto3uz.jpg' },
  { id: 57, category: 'Sherwani', imageUrl: 'https://res.cloudinary.com/dlaykkhkc/image/upload/v1760365873/23a49cc6f027a6e8915b01ab16ef4a0f_aiur68.jpg' },
  
  // Indo Western
  { id: 58, category: 'Indo Western', imageUrl: 'https://res.cloudinary.com/dlaykkhkc/image/upload/v1760366191/WhatsApp_Image_2025-10-13_at_18.18.55_63428dc8_nvudys.jpg'},
  { id: 59, category: 'Indo Western', imageUrl: 'https://res.cloudinary.com/dlaykkhkc/image/upload/v1760366189/WhatsApp_Image_2025-10-13_at_18.16.00_cf9c9ed7_llolib.jpg'},
  { id: 60, category: 'Indo Western', imageUrl: 'https://res.cloudinary.com/dlaykkhkc/image/upload/v1760366188/WhatsApp_Image_2025-10-13_at_18.17.50_682a5380_oxblgf.jpg'},
  { id: 61, category: 'Indo Western', imageUrl: 'https://res.cloudinary.com/dlaykkhkc/image/upload/v1760366187/WhatsApp_Image_2025-10-13_at_18.18.54_ca7eb8f8_w9plji.jpg'},
  { id: 62, category: 'Indo Western', imageUrl: 'https://res.cloudinary.com/dlaykkhkc/image/upload/v1760366185/WhatsApp_Image_2025-10-13_at_18.18.54_ee5c71b4_bcln5l.jpg'},
  { id: 63, category: 'Indo Western', imageUrl: 'https://res.cloudinary.com/dlaykkhkc/image/upload/v1760366183/WhatsApp_Image_2025-10-13_at_18.18.55_054c7901_elpsp5.jpg'},
  { id: 64, category: 'Indo Western', imageUrl: 'https://res.cloudinary.com/dlaykkhkc/image/upload/v1760366183/WhatsApp_Image_2025-10-13_at_18.18.55_a9dbe5e2_my12mq.jpg'},
  { id: 65, category: 'Indo Western', imageUrl: 'https://res.cloudinary.com/dlaykkhkc/image/upload/v1760366181/31ef5decd56b661e7b9f9257b9de51f6_j13ajs.jpg'},
  { id: 66, category: 'Indo Western', imageUrl: 'https://res.cloudinary.com/dlaykkhkc/image/upload/v1760366180/WhatsApp_Image_2025-10-13_at_18.19.08_3d54323d_horsea.jpg'},
  { id: 67, category: 'Indo Western', imageUrl: 'https://res.cloudinary.com/dlaykkhkc/image/upload/v1760366178/ea3da66b3f27f356493525040b7c2ac2_j502fm.jpg'},
  { id: 68, category: 'Indo Western', imageUrl: 'https://res.cloudinary.com/dlaykkhkc/image/upload/v1760366178/f0ab1d67661ecf1c911d937d7d1d4170_ezjayz.jpg'},

  // Koti Kurta
  { id: 69, category: 'Koti Kurta', imageUrl: 'https://res.cloudinary.com/dlaykkhkc/image/upload/v1760366339/08c94303c5c7cba2b24229bfe645432d_b0eys7.jpg' },
  { id: 70, category: 'Koti Kurta', imageUrl: 'https://res.cloudinary.com/dlaykkhkc/image/upload/v1760366339/6059f691ab004b48db6918583ff4571b_eu3yj4.jpg' },
  { id: 71, category: 'Koti Kurta', imageUrl: 'https://res.cloudinary.com/dlaykkhkc/image/upload/v1760366336/b818809789457c73bccd849bcc05ae70_ds6szj.jpg' },
  { id: 72, category: 'Koti Kurta', imageUrl: 'https://res.cloudinary.com/dlaykkhkc/image/upload/v1760366335/11447560aab763f0cb468bddc722dd7e_tvrb5o.jpg' },
  { id: 73, category: 'Koti Kurta', imageUrl: 'https://res.cloudinary.com/dlaykkhkc/image/upload/v1760366333/f021a8209d2dae204ee6662904280efc_e8gayc.jpg' },
  { id: 74, category: 'Koti Kurta', imageUrl: 'https://res.cloudinary.com/dlaykkhkc/image/upload/v1760366332/1fef6e148db4b38fbe1de18bb8321dfc_cljxgz.jpg' },
  { id: 75, category: 'Koti Kurta', imageUrl: 'https://res.cloudinary.com/dlaykkhkc/image/upload/v1760366330/5bed37d14e64c0a023260503f55660d5_hglrpy.jpg' },
  { id: 76, category: 'Koti Kurta', imageUrl: 'https://res.cloudinary.com/dlaykkhkc/image/upload/v1760366329/60fc639c99d89f85c014437c2fc437ad_oqeot3.jpg' },

  // Jodhpuri
  { id: 77, category: 'Jodhpuri', imageUrl: 'https://res.cloudinary.com/dlaykkhkc/image/upload/v1760366717/ce3fb4bd4a4c4f67557455e73e687353_lcuciz.jpg' },
  { id: 78, category: 'Jodhpuri', imageUrl: 'https://res.cloudinary.com/dlaykkhkc/image/upload/v1760366715/66b46c91e986041db98a94e9b62aac6b_q4dw0f.jpg' },
  { id: 79, category: 'Jodhpuri', imageUrl: 'https://res.cloudinary.com/dlaykkhkc/image/upload/v1760366709/4b3ded638d4ede1bf50e350edee3a33b_lq9fsh.jpg' },
  { id: 80, category: 'Jodhpuri', imageUrl: 'https://res.cloudinary.com/dlaykkhkc/image/upload/v1760366706/86810025bbf9f9534093f8328479db7b_nciwdq.jpg' },
  { id: 81, category: 'Jodhpuri', imageUrl: 'https://res.cloudinary.com/dlaykkhkc/image/upload/v1760366714/72f2bcaacce7d7cda7e9426c5ce5f416_rlvpau.jpg' },
  { id: 82, category: 'Jodhpuri', imageUrl: 'https://res.cloudinary.com/dlaykkhkc/image/upload/v1760366711/c1fbda2a11666ebdea2e5bf6f620a13d_kcj23f.jpg' },
  { id: 83, category: 'Jodhpuri', imageUrl: 'https://res.cloudinary.com/dlaykkhkc/image/upload/v1760366709/d38865db3ebc4419f9350cd0650eb95f_otbn5t.jpg' },
  { id: 84, category: 'Jodhpuri', imageUrl: 'https://res.cloudinary.com/dlaykkhkc/image/upload/v1760366707/f71c8e947b95770ac10db95d51a8dfa4_d3lhwb.jpg' },

  // Blazer
  { id: 85, category: 'Blazer', imageUrl: 'https://res.cloudinary.com/dlaykkhkc/image/upload/v1760366871/19a6c6783ee0dadcf0f26fc5fd677d4a_ybqoly.jpg' },
  { id: 86, category: 'Blazer', imageUrl: 'https://res.cloudinary.com/dlaykkhkc/image/upload/v1760366872/c7901c3f5597389e2b90fbbc47554e58_gm6i5o.jpg' },
  { id: 87, category: 'Blazer', imageUrl: 'https://res.cloudinary.com/dlaykkhkc/image/upload/v1760366874/0dda1ae73aff1937725224f28bc0d9b6_b5qlnh.jpg' },
  { id: 88, category: 'Blazer', imageUrl: 'https://res.cloudinary.com/dlaykkhkc/image/upload/v1760366876/1f4918ddbcd579939e14829ccbb0f466_lp3bw8.jpg' },
  { id: 89, category: 'Blazer', imageUrl: 'https://res.cloudinary.com/dlaykkhkc/image/upload/v1760366881/0b08789437bc614d0b361580c5352204_p5uznp.jpg' },
];