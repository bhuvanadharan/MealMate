
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import Navbar from "../components/Navbar";
import "./Menu.css";

const menuItems = [
  {
    id: "stitch-1",
    name: "Paneer Tikka",
    description: "Soft cottage cheese marinated in spiced hung curd and roasted over glowing charcoal with peppers.",
    price: 219,
    category: "Starters",
    isVeg: true,
    image: "https://lh3.googleusercontent.com/aida/ALJJyrAwQzJDjtk5YGDOmVxuu28RTkwuox8ok_2_4aF2K3YbO_HxBtyuxsm1wgun0gl8oPvKj9SB2w9wx5YAURkl1iCJQJ0XcH9BYzSYdNkd51jdxuJSf_cV84tCN_dCPSQaCVR3ladfk1RxncVSaY32ep_VFKAPAqlkTYxLZzqR5leMw0uYwQnM5gKf8k6WISeizrBZfXb-npWiyjAeuBylgqE0kShCIS7TizwTH2pQ64fAAJDihI3XYVYWNod2"
  },
  {
    id: "stitch-2",
    name: "Tandoori Chicken",
    description: "Bone-in chicken marinated overnight in Kashmiri chilli, ginger, and yogurt, blistered in our clay tandoor.",
    price: 279,
    category: "Starters",
    isVeg: false,
    image: "https://lh3.googleusercontent.com/aida/ALJJyrCw98nTiY7HqAhxiR4mHGRiZOOqQspQL4c6Ms1TBbqbhrEUgWWP-LgIa7_DUo94-kZWV1mmwqPEC4mxQd9ZhuAS6QhL-NuuC92ttZLGzqjrR1pn5w9pbaClhatRziCyQl0r2uUyJmuGDN5YyXIbLNPMCtOhGNJ-_NkKtJfrVK88GA3xoBYnSQfwlu5ELnvPf-7SXocWHrHkl07xC4M7Ues8g7AOtNgIS56vj1J4pbWKIyyjODKM38BN69AFK1wS"
  },
  {
    id: "stitch-3",
    name: "Chicken 65",
    description: "Crisp bite-sized chicken tossed with crackled curry leaves, green chillies, and aromatic Southern spices.",
    price: 229,
    category: "Starters",
    isVeg: false,
    image: "https://lh3.googleusercontent.com/aida/ALJJyrBrMWNqpIAhZCrClh1yW0K4ssX3A33iaHAeC-Q9vzm_ZNukXnlrj2weSzQcI35bn6vAFDNlRpPLiS498FUxMKrAesvc4cByBpj9FtFkM-y3EGMviPqmNDunjV1wgSJUR18Wo77lzxB8C-VTW55TznmO3XNQEPCHXp9kbyCRKI-OFA2huCLO00psQBEgmhWZ6ivKq5F55nK8P0kvAmAb279G64hB8q7iJhhmvtQhqrCFxL_7jQou6HwmSg"
  },
  {
    id: "stitch-4",
    name: "Veg Seekh Kebab",
    description: "Hand-minced garden vegetables, roasted gram flour, and fresh herbs skewered and char-grilled.",
    price: 189,
    category: "Starters",
    isVeg: true,
    image: "https://lh3.googleusercontent.com/aida/ALJJyrC1SnYQ8XNo2HeoplKl-mrMBHK-yiDEIgziaS4KBAswgvgsd3xpaIDNH0mTb8L9ROcGZCFTqywY4JshuOMQUpeqgONkGPxeymr0yS0p60hzbeCbfCBrQnnSblR6ju7DWYzhZLyhu-XvBjaHQhhXfbVcLUBB808RTwwcf7e5KCX4CxlbvgdvSrOWKMOw3ZCFVEF3ygpaurcUIfuBaxJouoNkCMbuhh7K8jZdXUjCIety34-O0ksmc-HX77XZ_J9U"
  },
  {
    id: "stitch-5",
    name: "Hyderabadi Chicken Dum Biryani",
    description: "Aged basmati rice layered with saffron, caramelised onions, mint, and tender spiced chicken on dum.",
    price: 279,
    category: "Biryanis",
    isVeg: false,
    image: "https://lh3.googleusercontent.com/aida/ALJJyrBEZmjEz6Cg_SuVt7b6od6M4MoNhyFTlfySAbKX9_9R0SmMKeg7iCUbN9EbFey6oZb7OEiz60kmAoCREGFYWuypF2S0yYsATfJxqaVDQo6QgzSI_G81TzFvkoRxYs0hXMmeKHmxcqwTqCjyh-svIdSRf2eNaDkCj7KSR2IpqLYxWpgUbZzzC3fmPdrHVJKOKbJwt0UKrmP-JIbmWptWVoGAwqFh6fMtptlTBQB2KuDvpqgNVAGEFdRJbB9ylCGh"
  },
  {
    id: "stitch-6",
    name: "Mutton Dum Biryani",
    description: "Succulent slow-braised mutton sealed with fragrant basmati, whole garam masala, ghee, and saffron.",
    price: 349,
    category: "Biryanis",
    isVeg: false,
    image: "https://lh3.googleusercontent.com/aida/ALJJyrAN_3u24IIpmN4e9PfNBFS4T2hkZfUUmRbMe9FE-m7F1dq_r3X3ypj37-G-6mui9eqwD4SlyeoYG3f7q-QWldDyai02QU862uHJyUWr1plJjIzoFNqzBYxBHQ7aXaMzV3Lu5SycnhGLSRZdHubDH5bZE7RSsPFr8_fy90QNsN9G7z0bMYuzThQeyMHTcL4_fXRGbe157bTgqMl9kPM9OgTaMhe0bFwSFuiXO4-ciykh2WZ0r1PSEqe8dtNKwO5O_rAG"
  },
  {
    id: "stitch-7",
    name: "Paneer Biryani",
    description: "Golden seared paneer cubes folded into saffron-scented basmati rice with roasted cashews and herbs.",
    price: 229,
    category: "Biryanis",
    isVeg: true,
    image: "https://lh3.googleusercontent.com/aida/ALJJyrCpUPTKgwOYLVp72c0KrcMdg0Lvf-NauIvUtd5tFqv0uifsOoFjip9A4iyUJV1lVENksXomXYbsQWWhrP57DJcQv4tyKYs9FdXrMehR4e9Yl6Lnitb1oI31HTKjyGB9DnM5JszcTJpL2GVqwEFmbc_y7HejACIzDH5bZXEe5KCkt3zRiKH6d3swlym2cUeqmkhVoeHeHOO2A8FGOJ2mpWadR6NK-G4LFNF50hUxOu7ib-nT75_wKOPhTm_aaSo"
  },
  {
    id: "stitch-8",
    name: "Veg Dum Biryani",
    description: "Seasonal garden vegetables slow-cooked with fragrant basmati rice, rose water, and crispy shallots.",
    price: 199,
    category: "Biryanis",
    isVeg: true,
    image: "https://lh3.googleusercontent.com/aida/ALJJyrDgWFSyUYukJDyM94-BSAZXLKAwjhOF2wKivjDo35dIDET0AUNSICvH10YkzzfCzWc1aszMK73m4eyzxQdh0dmj0KAwo6NlaRwL8k2aWUdUnRTfxUCxCphj3V3KYK7XEjbKr6Z3tTsSkHKnDCY2Ss20YA0Tfr7UXHNkOeeD-JUoX43ecRcqsemVvAtt6vxsN42JF-_VToznue3-196upvIvL_m04dQdSef3RVEPOkbUEJ-z9qY3pTM3lKSVKnM"
  },
  {
    id: "stitch-9",
    name: "Egg Biryani",
    description: "Spiced boiled eggs nestled in aromatic saffron basmati rice, finished with fried onions and coriander.",
    price: 219,
    category: "Biryanis",
    isVeg: false,
    image: "https://lh3.googleusercontent.com/aida/ALJJyrB_TuRqQr6BCmxchmcdmvmEd5VLhi8VcF7PrwuXSEooiP1pSuXzhi7IukPZMSyPDFiQLOlXQL0cAbtyNdGZTtri-FroaslR2gU-bWqSVZTEmFy_sWidJ0UDztQT-1Ghs2dsRi6iP94eEs82rR60ibo84P67ojVs3sXr8Q30SPQdjitQdl2IoNZDyvik7VeL-c6FxpS_7SEO8J09LHf2MlJDfxCbAmMPx_5wVNQxJUmOFuD-VhvmBVplPkg"
  },
  {
    id: "stitch-10",
    name: "Butter Chicken",
    description: "Char-grilled chicken tikka simmered in a rich, velvety tomato, butter, and kasuri methi gravy.",
    price: 299,
    category: "Main Course",
    isVeg: false,
    image: "https://lh3.googleusercontent.com/aida/ALJJyrCoXF1fkz9wXKaGt7N7tBdTmnq8Y1eH86DS4ZxQe9AbNoM80wvV9MuGwBQZXeRPpF74PknGZ5A_IA8nT6SWho1hnMOr_t9E2C67xtFLPUR7rjdnmIpOCamuUVGBDq4zOLcxBjUa0ZGAadr_-BJrqhTvH-EXdTgIHcyA7XWk-hE-VbrvARoUPvCfgoFV5XP-VN3ieFV2_vAoGiiGq6YOdzlXg7Hiot4yVx5A-u70seecQt2nlObojzqijqKkMQ"
  },
  {
    id: "stitch-11",
    name: "Chicken Tikka Masala",
    description: "Smoky roasted chicken morsels folded into a robust, spiced onion-tomato masala with fresh coriander.",
    price: 319,
    category: "Main Course",
    isVeg: false,
    image: "https://lh3.googleusercontent.com/aida/ALJJyrB2C3lYfuiQGryMZpMaTlJfaqp64PI_1Lq8hMRSoeZMHKfW42fT1Kxqy4fNbnsA2zcAaKXpMHWCOJarcX-oSy5Ya67ULl3VfM0zUPkLm2p7SUh5Cxva1N8aBIpuDvzkkV18CpzyyoDxywTOfX_M0HkFdmwSS_6WS8SugY3CIM87ZOSOl4PAPEmHbRryiA9B2pvpVoZrNvFwEKPfFJus44yt5a2qJYTJuVJV6WtxkrQ94tvv9aSxT6z24NSkvMmjW88ZyrE"
  },
  {
    id: "stitch-12",
    name: "Mutton Rogan Josh",
    description: "Kashmiri-style slow-braised lamb in an aromatic crimson gravy of fennel, dry ginger, and cardamom.",
    price: 369,
    category: "Main Course",
    isVeg: false,
    image: "https://lh3.googleusercontent.com/aida/ALJJyrC9OY5GTXMlFTC0BBjo3yrHlbu_14i_AgLA9qKu3qUI65X2WRSzFx1OqESnmR6w-GOtaOcfuKoo59egNcKK0U_UoMrJ38TIQO-WtedrW0EvAhvinwSMkfyzcukWMjTgdHkTeEHHUQWXg70cXid_2RnUWqnoZg52tSjF0C5UWlYharL4vQUsrntht6ldjmBP3KUX-I702nwckJC4XKy5MZ1EwBYUmHEofpYG1A7VVjrznF_h0QpnL-BXs8nA5AzUOak"
  },
  {
    id: "stitch-13",
    name: "Paneer Butter Masala",
    description: "Fresh cottage cheese cubes simmered in a silky tomato-cashew butter sauce with toasted fenugreek.",
    price: 259,
    category: "Main Course",
    isVeg: true,
    image: "https://lh3.googleusercontent.com/aida/ALJJyrDqUczivR3YGG63LYgcSXubusqAtuD-5yu6ofpZEiBeq8Vssds93ilVdZ89ahtzHajyBAHe19WHHwJsoYpBWePG0L1bWNXqdN3qTzOxfptKRYFS0oFCZ9Kch4Hs3ynVhua0KGwlP1ESNkFqMDfoXnjfH3gH5r4Od6ondc7vOnCQKGaCtKMUWuzZ9c9tqxEdnwmv9e1IPa_d_g_qugaImTAMyF6eFajgwVK0hl-ScoHf2mfPMR9ifPsXO-3wH7thbzMkg3w"
  },
  {
    id: "stitch-14",
    name: "Dal Makhani",
    description: "Whole black urad lentils slow-simmered overnight with tomatoes, white butter, and fresh cream.",
    price: 219,
    category: "Main Course",
    isVeg: true,
    image: "https://lh3.googleusercontent.com/aida/ALJJyrAlmcD1iQ8URyPkQxo7-YUr3HPfxGZj8GGtkoMCeO7HOboVZosWme4pDVyqneV5qaiyUXnAF9hdDhKBYIoSUelyaWzrphOHvhe1-J9Jg5BcIuNYsAQQ_dJkn-d62bNutjeON6w6i4vkQRtG_LD3Tlw4Xp9Dq58wJX8-NZya-UC1BY0P4z7EXkmM1Ly1E3dWVij3YmKJqWbmfcsjE34TtJ3yJxRsi6fC0E8g4jr6fAX-gGEpKtOqkoEEkhQ"
  },
  {
    id: "stitch-15",
    name: "Butter Naan",
    description: "Soft, pillowy tandoor-baked leavened flatbread brushed generously with melted butter.",
    price: 55,
    category: "Breads",
    isVeg: true,
    image: "https://lh3.googleusercontent.com/aida/ALJJyrAbyjVwphryLay7SbFN1bxnmWo37wCtbJBYUmbrKQVIcRla3GPnra4s1bQpaX2LSn0sRX8QjomORfPz49Lt0SIDtjjLJppC5kUZ3cgVdHgRUkb8-NApOR97iZwF8D2cXpqdBUACfltbBatgyUoHSbWCQIJK4zgx11Qqx6IdFWttYCALrmTSDWLDIQTgsEdlU5edvYWklMyWtJA1pTOzN-zMUYeanhq6YP3u3-7mRdrq9BKaYhSbYrvDiSI"
  },
  {
    id: "stitch-16",
    name: "Garlic Naan",
    description: "Crisp-edged tandoori naan topped with roasted minced garlic, fresh coriander, and cultured butter.",
    price: 75,
    category: "Breads",
    isVeg: true,
    image: "https://lh3.googleusercontent.com/aida/ALJJyrD7W6Fc6WqILHAEqQQLeBjX5KPApI3DUcnVJo59yEDqkiWn1FoRPzhJmjLc120OvYRR78CAI2kFp2XavxeixuzYVy0txFL2skYL8bQoO4cZwOKZwY3kVBeMUxp6_PQaEVun13Pcuah_TkmfNR2ho_VdhLjgvEVCRcIq0841ycUsOM9u3EqovMRCZ4c3F5CGLgkmKqw-ZNfEi3-RVPM5ULocS0y0H0YWTijL3TvNWR4bTrz4zmovm40NzAM"
  },
  {
    id: "stitch-17",
    name: "Tandoori Roti",
    description: "Traditional whole-wheat flatbread slapped onto hot clay walls for a light, smoky char.",
    price: 35,
    category: "Breads",
    isVeg: true,
    image: "https://lh3.googleusercontent.com/aida/ALJJyrC9_pl_1E-2NLtI0XXf2nHVqFjv_SERWV8TW4X-atIvgc9h0zPW5T_DsRZm2Yo2liln-mA_KbzqyFjyJYbO-q1W01vlfR7graUHkzEJPZz6sCt2ScKqd2AySJbls84KDMZkQKlwX81O5IaTUKvobfr76nYc0zy-GVXwSMpQOvikYEdTaZHwCCZZInzjT-1BuiEwztLUQyXjGLpx2KjixdDqul9nKh_BItKBvURZ0oGLK733Wpy1LCp1g5Mb"
  },
  {
    id: "stitch-18",
    name: "Gulab Jamun",
    description: "Warm, melt-in-the-mouth khoya dumplings soaked in fragrant cardamom and rose-water syrup.",
    price: 89,
    category: "Desserts",
    isVeg: true,
    image: "https://lh3.googleusercontent.com/aida/ALJJyrBOk-MgCjBV4tBk-PU8bXGIwK5ZHv25zmLpyuFjEXQeSeOMKz6aB26poWclwUvkTb7ovyaNpXx0Th2LEjBNUAO4-DtdAhXit-TB7xmhMkaGNjhGfkSoMhP8K_iuIJAJEWc-jKiUUHRZrZo2rQ6_EtjqgEQLXLVLE8OSVOtdiG6EIQ4tjqrsG_1jVOYDfJ6_sfv9OJo2LaBjdPgHkScJi6rORTsernsnEtGB61XOfYciKWZjVefwNNRwVsM"
  },
  {
    id: "stitch-19",
    name: "Rasmalai",
    description: "Delicate poached cottage cheese medallions chilled in saffron-infused milk with pistachios.",
    price: 109,
    category: "Desserts",
    isVeg: true,
    image: "https://lh3.googleusercontent.com/aida/ALJJyrD29laC5LZTaaY-r3UBzdhQyfsjcJberB-EiAgjECbvIMnEUhHd7L3l09bYLK43wUnvO8mi1NXY43QUs9qeRnzkVDuTJGZLqnmKf-naqMvJw5rNYQdRxk51fWkSITfCHfC9EiVOBRQ8u3_MoeR1IcH-cJADokKQiCsqA_N15_McP2VCNX0ZieNiXNxRC-U4V-DPabtAFUqixI2qJhVsouX1PLKmamIAMJNmfpFneTjhGxYTfRZrpw"
  },
  {
    id: "stitch-20",
    name: "Double Ka Meetha",
    description: "Classic Hyderabadi saffron bread pudding finished with reduced rabri and toasted nuts.",
    price: 129,
    category: "Desserts",
    isVeg: true,
    image: "https://lh3.googleusercontent.com/aida/ALJJyrCdd0Cdt137Ngcueu2FasZ3ak5hq8GTyfQvaTbidH5LjK66QCzwqych0cZ-SWdjMxhNSd_MTLR2wecYtFGYVBgQ3sXuxCe_OWiF9h1fOuq9dbdLfVWMAQHtzEeo7XjqGR8XeF5jP6TdqrSNRndYSQfzrJKkiLS4g6GanEJs8ykFwPkp0NwV_2TcKtO2_LrUc4Wu7QbsPatdkm_bQCkdUtgWHXAOZIG76PDLHC6OLutNnfRIxkhYaENWN_z2tH4D"
  },
  {
    id: "stitch-21",
    name: "Sweet Lassi",
    description: "Chilled churned yogurt whipped with cardamom and topped with malai and crushed pistachios.",
    price: 89,
    category: "Beverages",
    isVeg: true,
    image: "https://lh3.googleusercontent.com/aida/ALJJyrD3avpxV3lBRJa_5sSb4sr-BM8tj5qd7HhvOaajJq3vF9pyDziWFKZ2j6ZZBIH7lftN5xkvxG1qt238junlVdwA0ob5AXSFMDJPnoDi4MbDEaf37zGiIsxSpL1s7qivrqnqJwZgMzPcao-JjQNEbX1NwIAjxcfE7bMKhluXCNPICHrfA1hmDOkRTqoL12VFSa_SIJpJa1UMswQWz1QqsIuhFMS_IJXWtv_9YW5Sy1XwL1mX03fNcS344g"
  },
  {
    id: "stitch-22",
    name: "Mango Lassi",
    description: "Velvety Alphonso mango pulp blended with creamy fresh yogurt and a whisper of green cardamom.",
    price: 109,
    category: "Beverages",
    isVeg: true,
    image: "https://lh3.googleusercontent.com/aida/ALJJyrCUQzFNz4W3ZvixpB1PFSFx2nBLGrMCxXFfJE-1lDJkYLQlchb7YarWy6zh1iJGBey1eHDjZWt4RNDWRBpv8pou2qlB2rX4VQ7pjggzyBxdUHo__yiSsh72d2BzY2H6TFVjhCeRiUeMrg9Y43oRE9IF5VhnFJ9PblI61qi7Kn2Swyj-mnnte-o_-iEzTZvauv9Q0Uqx5wCEcbYIBah0UMBvDVxgK1_RCTAIZNLuSUpzDfiEsHfeqQmRqNI"
  },
  {
    id: "stitch-23",
    name: "Masala Chai",
    description: "Assam black tea brewed with crushed ginger, green cardamom, cinnamon, and whole milk.",
    price: 49,
    category: "Beverages",
    isVeg: true,
    image: "https://lh3.googleusercontent.com/aida/ALJJyrCa09AZEMdOCzl9R0BhnHN1-AD-arD0XAQGLkCtN-0RNPW677HOjgC8VU5QpX_LWvNCfrd7wrFnj6kMemAmVLiyBsRdgrSERjwhuTOIc3ebWWknsTzqcq81Ef_OvWCWheyhrlBw8-WV84nuevEEGk3isqg826tG7yDeJPK57ihU-gkNXl5z5JbFlZOGYmrc_LnePeBjrSSe6YseBSQxh4o8TpqgNSAsHa-wDSo4wmOF-qyhsnLmqfV5yQ"
  },
  {
    id: "stitch-24",
    name: "Fresh Lime Soda",
    description: "Crisp sparkling soda muddled with fresh lime juice, mint leaves, and a hint of black salt.",
    price: 69,
    category: "Beverages",
    isVeg: true,
    image: "https://lh3.googleusercontent.com/aida/ALJJyrAooS-NZmFvAg3GKnVcHUcueHyt-wU3YUubEQvlSikp-wbNMaMRV0NXqWuhW1SYnfuEmr2GMNYMGMpuXXdfaYYf2ieTwMCoqvQK1p7V_Ttz2VIfZC68FQ5y3SWfQuDHMG-Jk-_KxUeZsWTPtnVtU9l4FLAVM71XEcfC1orRk9qgFMJOQEByov-PDwZXb5stOUwmW0B_iWwDMrXcAT_DhPh1DcZ_zg7bmmLv4tX2Qq4Yd4jXc_GUkyED5SU8yik1"
  },
  {
    id: "stitch-25",
    name: "Filter Coffee",
    description: "South Indian brass-filtered decoction frothed with hot milk for a rich, aromatic finish.",
    price: 59,
    category: "Beverages",
    isVeg: true,
    image: "https://lh3.googleusercontent.com/aida/ALJJyrBhdViDs97uNI82N_Yct_DvR85N2oM0xXz0nXgpwsOj6MtHN_RfrTzqwWj8AA7e_gfm1PM6rk03ju4chPQZbx0ylb8GOjQGpjC7Kzm2mv4_p9SSiADdVnVPQ5ScIDSXiUepIbVVnHNKFNLjha55bMrvJHjD3yYBMkOhVOpeWKFKjENnET0IMOp0I_JizTYXZ9cxraDxZPm4uyH-7bVBIMEypen-A-uzmElYlq4B-Yc5z5wZcCGwPRd6Wu68ZA"
  }
];

const categories = [
  { label: "All Items", value: "All" },
  { label: "Starters", value: "Starters" },
  { label: "Biryanis", value: "Biryanis" },
  { label: "Main Course", value: "Main Course" },
  { label: "Breads", value: "Breads" },
  { label: "Desserts", value: "Desserts" },
  { label: "Beverages", value: "Beverages" },
];

const recommendedIds = ["stitch-5", "stitch-1", "stitch-10"];

const heroImage =
  "https://lh3.googleusercontent.com/aida/ALJJyrA7RQqmukbLWYs6SW09UC2WlfqmB-5ePUsV4_KZkK72FrGXblAJFp9fwboGxyuywrbafnvTxQgM-PtVAbsJiv4mPE6xGRwbukxImo309GZ7_nc93NgWBolu6KNpTS3MwUzpyhfkfVOa-SHpOt5eUv0umNLQVDqkvy5d4Jae4ao_89eZu0_rc9m_2p9Y_nQDNonwV4ms2MWEnUtf55CdB7T5QKZW9-HjiVHVcoIitqiEQ51HIFsnVnwBYIA";

function Menu() {
  const { addToCart } = useCart();
  const [activeCategory, setActiveCategory] = useState("All");
  const [foodFilter, setFoodFilter] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [addedItem, setAddedItem] = useState(null);

  const filteredItems = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();

    return menuItems.filter((item) => {
      const matchesCategory =
        activeCategory === "All" || item.category === activeCategory;

      const matchesFood =
        foodFilter === "All" ||
        (foodFilter === "Veg" && item.isVeg) ||
        (foodFilter === "Non-Veg" && !item.isVeg);

      const matchesSearch =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query);

      return matchesCategory && matchesFood && matchesSearch;
    });
  }, [activeCategory, foodFilter, searchTerm]);

  const handleAddToCart = (item) => {
    addToCart(item);
    setAddedItem(item.id);

    window.setTimeout(
      () =>
        setAddedItem((current) => (current === item.id ? null : current)),
      1400
    );
  };

  const renderDishCard = (item) => (
    <article className="stitch-dish-card" key={item.id}>
      <div className="stitch-dish-image-wrap">
        <img
          src={item.image}
          alt={item.name}
          className="stitch-dish-image"
          loading="lazy"
        />
      </div>

      <div className="stitch-dish-content">
        <div className="stitch-dish-meta">
          <span className="stitch-dish-category">{item.category}</span>
          <span
            className={`stitch-veg-indicator ${
              item.isVeg ? "is-veg" : "is-nonveg"
            }`}
            title={item.isVeg ? "Vegetarian" : "Non-vegetarian"}
            aria-label={item.isVeg ? "Vegetarian" : "Non-vegetarian"}
          >
            <span />
          </span>
        </div>

        <div className="stitch-dish-title-row">
          <h3>{item.name}</h3>
          <span className="stitch-dish-price">₹{item.price}</span>
        </div>

        <p className="stitch-dish-description">{item.description}</p>

        <div className="stitch-dish-action">
          <button type="button" onClick={() => handleAddToCart(item)}>
            <span aria-hidden="true">＋</span>
            {addedItem === item.id ? "Added to Cart" : "Add to Cart"}
          </button>
        </div>
      </div>
    </article>
  );

  return (
    <div className="stitch-menu-page" id="top">
      <Navbar />

      <main>
        <section
          className="stitch-menu-hero"
          style={{ "--menu-hero-image": `url("${heroImage}")` }}
        >
          <div className="stitch-menu-hero-inner">
            <nav className="stitch-breadcrumb" aria-label="Breadcrumb">
              <Link to="/">Home</Link>
              <span>/</span>
              <span>Our Menu</span>
            </nav>

            <h1>Explore Our Menu</h1>
            <p>
              Discover authentic Indian flavours, freshly prepared with
              passion and served with love.
            </p>
          </div>
        </section>

        <section className="stitch-menu-controls-section">
          <div className="stitch-content-width stitch-menu-controls-inner">
            <div
              className="stitch-category-tabs"
              role="tablist"
              aria-label="Menu categories"
            >
              {categories.map((category) => (
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === category.value}
                  key={category.value}
                  className={
                    activeCategory === category.value ? "selected" : ""
                  }
                  onClick={() => setActiveCategory(category.value)}
                >
                  {category.label}
                </button>
              ))}
            </div>

            <div className="stitch-search-filter-row">
              <label className="stitch-search-box">
                <span aria-hidden="true">⌕</span>
                <input
                  type="search"
                  placeholder="Search your favourite dish..."
                  aria-label="Search your favourite dish"
                  value={searchTerm}
                  onChange={(event) => setSearchTerm(event.target.value)}
                />
              </label>

              <div
                className="stitch-diet-filters"
                aria-label="Dietary filters"
              >
                {["All", "Veg", "Non-Veg"].map((filter) => (
                  <button
                    type="button"
                    key={filter}
                    className={foodFilter === filter ? "selected" : ""}
                    onClick={() => setFoodFilter(filter)}
                  >
                    {filter === "Veg" && (
                      <span className="stitch-filter-veg" />
                    )}
                    {filter === "Non-Veg" && (
                      <span className="stitch-filter-nonveg" />
                    )}
                    {filter === "Veg"
                      ? "Veg Only"
                      : filter}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="stitch-menu-grid-section" id="menu-grid">
          <div className="stitch-content-width">
            <div className="stitch-menu-grid-heading">
              <h2>Full Kitchen Selection</h2>
              <span>
                {filteredItems.length}{" "}
                {filteredItems.length === 1 ? "dish" : "dishes"}
              </span>
            </div>

            {filteredItems.length > 0 ? (
              <div className="stitch-dishes-grid">
                {filteredItems.map(renderDishCard)}
              </div>
            ) : (
              <div className="stitch-empty-state">
                <h3>No dishes match your filter.</h3>
                <p>
                  Try clearing your search or switching back to All Items.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchTerm("");
                    setActiveCategory("All");
                    setFoodFilter("All");
                  }}
                >
                  Clear Filters
                </button>
              </div>
            )}
          </div>
        </section>

        <section className="stitch-recommendations-section">
          <div className="stitch-content-width">
            <div className="stitch-section-kicker">
              <span />
              Signature Highlights
            </div>
            <h2>Chef's Recommendations</h2>

            <div className="stitch-recommendations-grid">
              {recommendedIds
                .map((id) => menuItems.find((item) => item.id === id))
                .filter(Boolean)
                .map(renderDishCard)}
            </div>
          </div>
        </section>

        <section className="stitch-menu-cta">
          <span>Ready to Order</span>
          <h2>Craving Something Delicious?</h2>
          <p>Your favourite MealMate dishes are just a few clicks away.</p>
          <Link to="/menu">Order Now</Link>
        </section>
      </main>

      <footer className="stitch-menu-footer" id="contact">
        <div className="stitch-content-width">
          <div className="stitch-footer-grid">
            <div className="stitch-footer-about">
              <Link to="/" className="stitch-brand">
                <span className="stitch-brand-mark">M</span>
                <span className="stitch-brand-copy">
                  <strong>MEALMATE</strong>
                  <small>Modern Indian Kitchen</small>
                </span>
              </Link>

              <h3>Good food. Great moments.</h3>
              <p>
                Authentic Indian cuisine prepared fresh daily for warm
                dining, takeaway, and doorstep delivery.
              </p>
            </div>

            {/* Footer Explore */}
            <div>
              <h4>Explore</h4>
              <Link to="/menu">Our Menu</Link>
              <Link to="/contact">Contact</Link>
            </div>

            <div>
              <h4>Dining</h4>
              <Link to="/menu">Order Online</Link>
              <Link to="/reservations">Table Reservations</Link>
            </div>

            <div>
              <h4>Visit &amp; Connect</h4>
              <p>Restaurant address coming soon</p>
              <p>Phone &amp; enquiries coming soon</p>

              <div className="stitch-social-links">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                >
                  ◎
                </a>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Facebook"
                >
                  f
                </a>
              </div>
            </div>
          </div>

          <div className="stitch-footer-bottom">
            <span>MealMate Modern Indian Kitchen</span>
            <span>Good food. Great moments.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Menu;
