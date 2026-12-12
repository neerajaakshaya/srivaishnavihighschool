export type PageId =
  | 'home'
  | 'facilities'
  | 'team'
  | 'transportation'
  | 'gallery'
  | 'admissions'
  | 'contact';

export interface NavigateOptions {
  page: PageId;
  sectionId?: string;
}

export const SCHOOL_INFO = {
  name: 'Sri Vaishnavi High School',
  shortLocation: 'Magapet, Mulugu District',
  fullAddress:
    'Sri Vaishnavi High School, Near Police Station, Mangapeta, Mulugu District, Telangana – 506172',
  streetAddress: 'Near Police Station, Mangapeta, Mulugu District, Telangana – 506172.',
  mobile: '9441157397',
  mobileHref: 'tel:+919441157397',
  whatsapp: '9000793782',
  whatsappHref:
    'https://wa.me/919000793782?text=Hello%2C%20I%20would%20like%20to%20know%20more%20about%20Sri%20Vaishnavi%20High%20School%20and%20its%20admissions.',
  email: 'rajestvv2004@gmail.com',
  emailHref: 'mailto:rajestvv2004@gmail.com',
  timings: '9:00 AM to 4:00 PM',
  workingDays: 'Monday to Saturday',
  established: '2016',
  classesOffered: 'Nursery to 8th Class',
  medium: 'English Medium',
  board: 'Telangana State Board',
};

export const SCHOOL_IMAGES = {
  logo: 'https://lh3.googleusercontent.com/aida/ALJJyrD6IZQI9AXGdJOUqg0Uvsf0ew-kqVdgjgEQ4bWMVGG_8T5j0JPWL_vIAhgwKTWJjFFQd5wXRzdhAnB83SAlZUwCtsfQIwSdTHJ3Sl_NazUHsrgvyPa30D71_RglG2nRBF8mYzWvgZwP80GH45UkBOiXfY4rZT3ovOroD1PwYND_ePlzvlweIcFctqVFPOb3Q4tXM8mpFcRG6wg3EVmeSOF6cxe7TCUHs-APCQh5zDl0dH8ATBcnnbL7tw',
  heroAssembly:
    'https://lh3.googleusercontent.com/aida/ALJJyrDn3G_GJYgg7pNAudUinKj3YecZez5-G2ZKwA_4DxS1IDGNuyno7ZBHS_W4dVYWynZ9RK4lNiZK6iIeKWrtwB9GzfP4M58Aocza49dtdex_s9dnu7BwAuuoe7S7pzCiMYrls5hBQZQUC7LweqpxDqymjywPqtkbSzwQxZ4YUOOLDaTsm2t4rGHHUDCXxgoWzPjqKGp7Q89JOqv-FzlD-poIPfnAdr6SBJgSmPjV8s9nf0oVugKdx-it2g',
  campusBuilding:
    'https://lh3.googleusercontent.com/aida/ALJJyrAtOj9uwAHBJxq9mByqejzMw1HcRSJbjpd60IGSTA16P0rMDzxjMc7upp3kmSaDMiX7tHgWiQFtx5QLyrApc8QlVCLkwn3JuodAl5Y5jYZYIxIhzJhMOy60iutZipzy0LUiN7yKA6STrLMV2sWwiwfc6ydQbXItXPPYVD3_0K0Xgr2jbZq3DUQQpZQTyFt3rC_kpLEH6YGkmX14HL_-Ak8WGPOjlqPDXeWtZY0rBV8-98EPONVemQVLXg',
  courtyardCelebration:
    'https://lh3.googleusercontent.com/aida/ALJJyrD7D1B89RePlDxg88RWKC5t2Z2vhclHNYnuXauI33woxU45DtiymfSoLAOLDF3vatZAvO4cohmvQ6LxGHFmdz_n4sPQVuXyMHU2DV4JyMPyr_BAsJbIzrprzvS7a4iU1khl9IDwfUg3MrkfrfAuRGApgM_Rn838yWzCmdaxcJSSGn06zjyRpLNzxQ4jjC58Cuh45FD28eJcm_5LQQKoTXzO0JMr8Kx2JdPDB-KidnXLfkwq5PaSD1K7wg',
  classroomCraft:
    'https://lh3.googleusercontent.com/aida/ALJJyrAIqQybRJDLvgcTMXGVncK3gd2n12Gpvx7PFhV6lJtf8dcf8iz7wpHKZAkK1lFa3qlkfvgANwU9KLjmpvAGFui95SXIMuuVbcBEkm_JgbZ5yMPmMLLXviwJbdVrXVbGd45q1RFco9i9uhzqL3z5fkZPOEE8Em2dVnP3XuBsDNa28-dDoOvqURc0RPWFW7SExSsHtdZ9fq0ZAQeHL0T-KuFkyQKJidaEbLaclmzvSvO2xDfdCqjiuPe9sg',
  bathukammaStaff:
    'https://lh3.googleusercontent.com/aida/ALJJyrBGRLR3if6mnAYYS_oE6xs0tz_eZsFt82mBYw4L5Ht91ymdcOvq-SJeVqd-MrEu2F-cwyhwGtDmiKqhJNogGgdMuRbRYyrkUb3i51_WZbc5XYV2SylcK0Rljq5rAXRNyXuqxScpZol_iyk8ARJOTNpzj0ohOEEpqHIu-BMz-5v-zBkXSFW_r_YqsvsN6CwFfG0Uu3hy0TNu1mYOVZKl80VyVhvxsL15dp1yKxBi0Ij9cvZ9SW3v8LTIyA',
  decoratedClassroom:
    'https://lh3.googleusercontent.com/aida/ALJJyrDYVwzDSZHOw_BB97J52nQLQ4DfrP8dW7kiOZfky0yGE1la-uPYyLh_NjdQ25hpRhJ8stUQtjRvu1adMUuE6kjWOnf1XWAIEP70ZOYLauuKs1LDDjtLlQdNti1Xu3ESNg2kMsDrsQrDnTUG1yehgAnzo5Pn350zzHIlQxzWj6vFxaJxqzCpmSQjwr38iA3TazApDMrNj_MbT4suZ245DesuQS8ZumtObW3VwFbYEtHIVCzOT2n8GzUgmQ',
  excursionGroup:
    'https://lh3.googleusercontent.com/aida/ALJJyrASkVAnPVDV-LNMFRGnIjJtFvS1UcMN-BIxMblgt6TDkIltPNt6-w4wxbDkGE4_iQ9A_MEU2UO4psIBJ41N7IwFC2cERCB-z7AS_NMW8cjlMmyRIgQ1qAT-wBakNZUTghLR5EVBBXmYRmpkYx6ncJk39__djwMGxXo_xMEbnwk0YIdQjyfebFAwMQ8lIJXJqfui6lZ55pjHT-1JXDh9_fYjs1aBtOC--s9plkYr7J9OzdRtz7enVVrV',
  culturalActivities:
    'https://lh3.googleusercontent.com/aida/ALJJyrBHk0jHFCBPJqrbCG6Ec_JunvCYXYKHhbta2xB2OPl6nJMfbhAUP_tY6Tsm5XXKs6dRYivQYFN0Urks-Mh73zAFF65UOUqnfe2Egyuiy_yp3oNH6GQz-2PsGqxfv28ZMainl5v5ujR2LNKx07jdFc5kNrWQ_HxxNIKA4gUHVsQYGFKqS3vnIjREXNgZd4ga4jleWxKLnkMlUjaxAlalwVHShxsRd29J5SMaP0Mu9Dh-Oz3FTMdRYesPNQ',
  sportsPhysical:
    'https://lh3.googleusercontent.com/aida/ALJJyrBo5hw5t4AoU4bdwiGHlig4h_aYa51t8BI4KUe0LxelqaoPPjqysVJQsJ1iZncVAfJQ1aQd2mv7XeE4Ck9QDKeHNLaEgb7NExEhZ6EyoiQla0lResmmF8PxcnsRUu6OKvMOuKo9P0bLRH4nF0Yu8HCgyhjbfGmPAryeSBnRsY-EdkoyF6HX9GQ3UZMjQvw72jOJr9NDXoPvhNx1oUuwBQOqjv9-f4Gq-cerlQbKGFklxs2VOQoKeo7B',
  celebrationsSpecial:
    'https://lh3.googleusercontent.com/aida/ALJJyrBbNant6-ESea7JXUuHlwxBIR20ssBAxFB_iSwdi9_yKVXHDPVJfStHoM24B1ieEKGPsixyFABUYQ6D_N4g2-lDAoYX-ICAYyLNA8Pi7r8xuW7rjinQ2p3GariSlHrimCfeUfQbHeE9uciKy2f1m_02lg4mCBHh_YhaI0yrKWRnvOagCrZlxCyVqHnEmCEYaWVbOMLXSS3XJZDJemuaIj6Q8GObSVB64UgMtOBWOotQOuNeQ4m5MlpO8g',
  saplingPlantation:
    'https://lh3.googleusercontent.com/aida/ALJJyrDapQkoURp8qBdspMwpn3YO_y3fMNCoZL2qD-sfWcHgQ1ohYiTZsrVdBfvjQTwp9yYWYZ28iPM2g7r9WBZUrG2MMt2HLqJ2Q4N_V97Vi6obrBRRc56SijHsyuGhPZ4bYSfr_gAypsTFH3k5P9QzXvQ5pikC5z_a2oQQcxHX0wvNYbFyXXedP0VIvi2alQkpSYTVuVx7UqmualEFWChhW8DxKABIBw0bn8GKoEcCR5sDSYTHeQ3QXROm0A',
  chairmanHome:
    'https://lh3.googleusercontent.com/aida/ALJJyrC82ZzoNNHDGdZKjCJIA0TOs_SdkcZBW7DnIdddYZx5o_kvkNQfy1b-hZ_Q_OtLzXFF5gPKyXFIw8R1cjpGiRMpa8KhprL5Ro3TbRrui5dBvXdcE1BUx1Pck6QYMGHgOTi-KpcYYEMrXY7hGU-4DIyppcySxa4nwLTPtXeRD4ksz8LFDHv5HdGyixeBNECTgk-iCZp6px_dPj_WoWK68yeXXvgcTVRNEQtLwVZfsdUpZ1yGHGUXsvOuOw',
  chairmanTeam:
    'https://lh3.googleusercontent.com/aida/ALJJyrARKQ5MbN7mF0fq2Qi0-7ZEcXM5Qkj4g9LN9QDscngTgIglcXCMKO6vxcbWjXtesS5FPsyEqZ-NBe4Lx2wlswwwp-59QiT9w0_SXNTJ3YR_2Rm-heRjhhqdyBxo7Txcckv7x3ExP42vgq5jhDavntNjeBKHDSwTx7_cD3nGxMQtUmDLkTPLZvlSdexLuOIv4LUgjmQ-UFhh_GyI0bnEHipm1soP5vUtHZWwukx9CLg2xFQU_ycYpr6y',
  rajasree:
    'https://lh3.googleusercontent.com/aida/ALJJyrB7NAvFOrCLVYk8UTtcjYrhmhtE-ktk6Jhvrv2OMdn4wcRqdjn4XmlSa7LZKVvC-MEuqN5IP7SWGyiMudyLaCrdjIdTtHRpjRc7k0YOWGAM3g61a9EdDFWDrrKSaNmRYxiEjBfrO9faZM2XtBDyRGLcqf41JJ-vC7rqyqz53CbyiqYc9C2YITYwbY-SkA-trTDuiSg0TdDa6EIB0DLN1mWb15YMHsuFhQeWfN9ouzhb8zH77GmY3-gn',
  spaciousClassroom:
    'https://lh3.googleusercontent.com/aida/ALJJyrDuGmyj_TeOGme114PBYV9AlRDJXeOGXJDfuTJUxZivl_u7TGTgTmvuyHl2gKY05CoKkAFYz4WuOYeLofIkmCTgwwsNzqpHq8Ezuo5YFzP8LYrWdcSFCs3uxDXK7BJ7mFSjMHOv-2uZF_J6AakxelQguaCkjo_b8I5jFwbE6mIJvQYnJ68y4D7J77R_J-huIuSMM2A-ey5oZ-M3x_FyIgsG3eXwi_zS9rkFI-1s7FKqCFMW56cMZmpEbw',
  sunlitClassroom:
    'https://lh3.googleusercontent.com/aida/ALJJyrDDMR-yg2DE0_4Ec3GSWub8YaO5RY_Hc8S1ddAFiMumszSXmML56wmfG-iGDdPowo5n-3aB8HRsamplZWX8FZ0blLXxFlkPdZ_-fxGtwgBG3SPChP_xgQEpj1wg87DSx9iJ8ibJIUBp0JTiN9LAcaCtJ5M63zRF7d6Q-NmpjlQE0mpzFE62Gx9lxIPnGa8JKssiJYYrP-omHrA93u1svKQOaoFfuhpLpv4DSNZkbUzJVioO4iEjk54gPw',
  classroomSession:
    'https://lh3.googleusercontent.com/aida/ALJJyrDi72HqzOG_FyX2f2II49ZHxu619EpAkw606zVam5TpsBaY0ET9tUtYJuGp4ksG2bAHQHJr-3a4SNTU_NNpa2bJZIfqjfXvs-qU2nnC1ADwrOzP-jc8zt3JcA5vfBvqYyiL-Dhfnw5oKU9aq9xKxKBetUa7EwT-G9GjWCMrER2QJ4oE0A2DoGxiqvGFlyf-YaxncWq27qmCTx9_fNESW5Na4QeAoJgR_LfkeFuvj0sxjiH03Rodrg9FJA',
  flowersGreeting:
    'https://lh3.googleusercontent.com/aida/ALJJyrAck4Jy0CC8gUreBACCMs2Z5fskKp3CMg1ZWTvqt--Xde-CvSKZkMNao40GsBrAcBnoyC6c8hE37lk5cqEqPB7Fs29dfpNzOJfa0A34ljjwtXU92b8PsPapdc2clBxICZchX9174Xj718amLA2clJt0BQNJIxiA4hyyXLEcVJLPqiSjjofiLOiGuLIgYbmQ4I1l1GbbW5UzK_mxVAHZij0-e3CQq9CUiLw9XHHt0kNL_U3xGEumFaLvFA',
  courtyardCelebrationAlt:
    'https://lh3.googleusercontent.com/aida/ALJJyrD1O5g85tivagV6awdWV3hTjqr28lDFgqsazwuB89mrg7vjsuNe9oYcMd1JeiliuySCbR9TxnXOysZ9aSGjVXWsoybZmnd-B03Urt8-5nnz4h9IIhmj126YK-Xmn-mRvtDpbLsegfmMl1enYUHCSAeEm3tEm-q-VLjQEG-ngUSOlrd08iFcSyRQs92sAhTA40A9o4Wvd3s8qvsAx1JywvELpsIpBqOHLhE5a2kKt2QI726W8N0k44pWIA',
  independenceDay:
    'https://lh3.googleusercontent.com/aida/ALJJyrDUrrgvrS6TP8CfH_TVx3A-W-eo6oUcD3baiGEIKgD1P7rOSOzAA8FOZD2mlJ73yPCFIpHLzhC94btQxpgzKvgsJ9lFB12RCzVf4wFhtk36otT8abpM6LETOeTK4qEpBcdi3AeHd4ZaTHpnqzLvMBqfgKGPeddeS7cY_N14Ga1n1WoVltFH7YbDKzNvsi_9FMYVEAk5eqZ1LvjfiPuFgWRkUyjNUckh-M1o6d4ExXjbebULPfZM9fKqLg',
  sankrantiRangoli:
    'https://lh3.googleusercontent.com/aida/ALJJyrCqzuVUK7DASAPwxDrwEIDP4ENtxT3_FKoZIDMTpvkaNscz6AIMTDRV4YhF0zCo2q8JzFeaxlUiMhAjqWRb7emE3VC18Ppd_8CO9tShIk5ZfGb1lmeFyAx6tKpJbIwqJznJJ7U24cbjrHvhPFmKVFkwdpjsz5FMe_s70mmqKAhPCXkslw8KNJnzDN4Z5GUEyVGvGKs3r9ywj2AGX1N-UBZ7SpZeYvn72cP4BwVhEJ4H4Wf2kVfYU09w3w',
  bathukammaFloral:
    'https://lh3.googleusercontent.com/aida/ALJJyrC4x0U8oFJRNyfO1YrSgECZ6XuXowJpAb112X4hkLdeCWu_ZGEjLRHEfHq_8KVYrg-1d6jcx9Dpukt0G7jcsuRvGVtMPNZX5q8s6viXHEvQQfc9y_mjLzWUlU4dlLK9J3hpqiXfonL8D1C1rGLuMsEAj9WxPfS-vUKgg2cjADLv7YBYV7-GypUhA94Sacw-P0zCDSwzWtoBy73jTs0O_GwZznLoabu71IqnsxkB2BHYGJn10JHaN6yYQA',
  mathMuseum:
    'https://lh3.googleusercontent.com/aida/ALJJyrBHzYRqM1NeFAQ8ywVy9zllCpmjYmPHl-L_6Vs9XIasJ8ayqrTTbbDv9nd8DJbGAMsNEroAYxv5PXNAnIZA2stADIExfAvHC65qcH5XXpJyiTw686dLuos_YIRfMYk5IV_ER4jhWDG1gHYBY2xpAMhf3qLBcHUundhBx5Vqp2cdkt55Po5wVziN-M3uefDZT6sw1cKCVpulE_rjws2O-g2suO4U-UtUQ3AqBtTU3cJbFk-vFqFSVIj4BQ',
  tribalMuseum:
    'https://lh3.googleusercontent.com/aida/ALJJyrA0M4GK1-n9bHhIncoGwO1LZWzUtnCaV3_wSQA7tbf-a_Pxaezwd6B0PbMo2PyJ21xOVJ1oKEzg8QQR1Sy6Qsl5SmG1y5QzjpvnbDEd9qCUAEDQnoSMq7hwNfsivn-27PxAeTVUWmSKtfZCrPZmDD9XCViT-e9KW7sKXU5TfsG4KTgc6EJZNQ8RplPLNijsAXhke8t9FPZX0aM20E2iZ8eeo-s6CLE2Gzpjh1A_NqQF3u5Xs38lgCwl',
  leadershipPortrait:
    'https://lh3.googleusercontent.com/aida/ALJJyrAoGaA-0uxuFlNFrliwPKAMSRzVCxDkt667qm0lwXSziGxB8Rz2uk-eAyUa3V663_PkfdA8luga9oP8MCgQnf9calL1qqOJOXK78o79vUOwp1Il-d0rNi9aDYx9hrfU_wVzqTKBe5kFPYYTOzWQdo7AglE_wTZm8i_7x-I_hdHLsA5trQPABYUZMo5bZ9clcXocJw082gZYpiMSNtpn2dL-xD4PKCzIL7IDAOv7_bJk-N3z9kiNbiyZ-A',
  floralCraftStudent:
    'https://lh3.googleusercontent.com/aida/ALJJyrD6BBKaWdGujlCwQ3WWa8P1M-zVHcUfNSx-EFdPqapU_et0_bxuFIkwyccBHZylTi4LPfNWyv9vF9W2xlM9JA90ls-xR4Kmib3dBAER1QSKRqX1zY0gDRgA9IUo33NoQ4pZQI-yTacMI2LZE_2L59xFcZ96yXITY3rRewWwK9jY24GwHtP28nQvLnI6_AknE3ZjLIbLkoUJ1S2fGxK6FzbhkUosLGAMAaAf7uWkc5MR-djKcY_FZkV4GA',
  rakshaBandhan1:
    'https://lh3.googleusercontent.com/aida/ALJJyrDzHg8233HA0pXjeNPNZ3oX4iEuFUb8jhQe5HKLvE_Ti3g-R66RuGmMlQv17_t2uRJp3_i3N1Dx1zKkhiCCBC5py3bZ90rQHBHxDoECNs1ikYLNynrXK23RuyAfwxjR8m77NMx52M7j0xv177hx7YzkWsSPtFJQZ10gSR4U1cYgQmi8yJP7Q-2C4xvEhyTp_QD0G58LUAUlSUps-BFrGFp058axFDQmcIqWcku61epUNpDLFLwZqsy41w',
  nationalDayBus:
    'https://lh3.googleusercontent.com/aida/ALJJyrC8ZLB7oAtRSJoB8O9f2bvsZdIauXoULS1G3Hn9x2Hb3Ufj3qDjMcOYzEjR9Ylc4FTwK-_eRDPlhtX02gulnP0LWbrF7Y0cfQJ2AfB8pQg96icq0F_CsslHuGCX-5PGjtNimtOMe0kRa_KR6sqbP9GOtXIokD5W-rX6WgP_GFc8x4p3j_CvKATmtIf0rpWvwr-0UaYAuJRmelAzk0j2ggwfWf6arLMUe0MTYf9I26STgxbXvnN8jwhp',
  bhogiBonfire:
    'https://lh3.googleusercontent.com/aida/ALJJyrCNYo2ETRdfZEssIPrdnm-jzElwkfdaM5L-AJ74tIV5uQ5Qdyv11xtURRnMFMiYicR_Jd4r4esqHyo3j09aFg6mEg5wwBYXdhUi9L_JGi6Nr8zSeQul7YnMhtDxvES9BfR18P1O6d-egByQL8CIHEpHIcJcPedfsU4u3dq4M2qdsPpjb4y4k8L35d7_sOC18YJ9bBfkjWhMC5vyxKkEhrS8h2Mf-us_dCG7QYfvf2Fr7MeutfUpf_XuvA',
  sportsRelay:
    'https://lh3.googleusercontent.com/aida/ALJJyrAVJU2WghNsW2Ir2AGbP0mvvOtnl5gHli9CxgUfAL9EQH0OvRDKPWdlM5ubBVgIYhWvR0EuLY3wGTjd1sevj290laHhbsw628lYr9EdHkG0KrwGFJwv0b7LNGaXmmB4X9ARJ0EHVTUxTbj0q7yZEWlAJX5lE3FKE0EyccJJ13NQUA0aUgz7VhXoPmgYHv-nOjWxV4VtOpNt43_R7z-UDCOId7zfSbbxmuMEeydfY9rrUW_F23mEyuyPmQ',
  rakshaBandhan2:
    'https://lh3.googleusercontent.com/aida/ALJJyrBYfgb7MRKZqm8QKKZOZYm-iLxviRf-549TxKsXU1J5X0ZpYi1gUp4AjwADPxYlQBgCdJW_j7JE_fK5eFU542dbrahKIlIuYshtcOFSe-ns7N-GyjlMpYJKREwHamvyssqDdPhjcyHsPCMlyZqxi-PyRL6ms5lzUrqkjjxdjUGrvLsNJRy3DMQVzCGAfbURdROGWOlN3S2p-cWtCIsqXN8gxYaCtL9iusLdnZo_M4de8mgVVXGezs3vIw',
  marchPast:
    'https://lh3.googleusercontent.com/aida/ALJJyrAvXVWqM_xtBDsIXM-ZiYQyhefX4upBt7065_0Fpq6JKn6Y3TdwXDiFUSR3m3Hqy__xGWkrLxLdO4HLHY8PcclYbNTV71MiLFZrVXGpTjeuMGO4gd9di7Eiv05qnRphdGX-R8lyASZ7ARhOE-9vRvPsgE3xbkj9-5PYJf90-CWo8DJZfhtRdZbdlWGJGegUFRCZb8ZMgpAaTi4B9KueHduBRbHiY292XkdfYvh9pRdvNfzwUCRwMVlB',
  pongalKites:
    'https://lh3.googleusercontent.com/aida/ALJJyrDyJLiIK6LdN5ciAKF_PZrnil3Ih79sqen40QXwFXnxGh2st4duZDDACVsU6_HGMeAIKkEVmqozKplyuoldBQUg1Fe9MYMZOoRim2Vdn4ehWQFGEWlbzYV8zQ9XHiFAr0ygqEr-sEMaKNZDNDXwJ4dGi-wWU0Ymd_5Y2MNivkqcvTxWHaR9v8gBOTOf6yJ6NbJB2NklOpbSVu1PlNE8j-wlOeMSRCw1ynJSGK0ygOXFL9mmcZiL24la5A',
  republicDayStage:
    'https://lh3.googleusercontent.com/aida/ALJJyrAvI8E8YcA71HetndycQYR1MDzdX10mPPKesbadIJiT8izdus8JV7stjR2yYMBoFdHxRWzyOKx3E450d7Mo9N-z6bnR_qW9sef1JzmDulR_1uYZxS4T5IB7JYMkHJdpiC5JJim5EtYSYFmxcK13LNLxGHGWCZl63qRlqJyKjuMdb5_m4o-bxd6f4yDXRGHR2hIrRl0uTuHmUXYuNc_tMbFQE4CjqElA_HltEmk5CYslTRDm8RGw_pKZtg',
};

export interface GalleryItem {
  id: number;
  categories: string[];
  categoryLabel: string;
  caption: string;
  dateLabel: string;
  src: string;
  alt: string;
  objectPosition?: 'center' | 'top';
}

export const GALLERY_CATEGORIES: { id: string; label: string }[] = [
  { id: 'all', label: 'All Photos' },
  { id: 'school-campus', label: 'School Campus' },
  { id: 'classroom-activities', label: 'Classroom Activities' },
  { id: 'management', label: 'Management' },
  { id: 'teachers-staff', label: 'Teachers and Staff' },
  { id: 'independence-day', label: 'Independence Day' },
  { id: 'republic-day', label: 'Republic Day' },
  { id: 'sankranti', label: 'Sankranti' },
  { id: 'sports-games', label: 'Sports and Games' },
  { id: 'cultural-activities', label: 'Cultural Activities' },
  { id: 'student-activities', label: 'Student Activities' },
  { id: 'other-celebrations', label: 'Other Celebrations' },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 1,
    categories: ['independence-day', 'school-campus'],
    categoryLabel: 'Independence Day',
    caption: 'Independence Day flag-hoisting ceremony in the school courtyard with students and teachers.',
    dateLabel: 'Independence Day Celebration',
    src: SCHOOL_IMAGES.independenceDay,
    alt: 'Independence Day flag-hoisting ceremony in the school courtyard',
  },
  {
    id: 2,
    categories: ['student-activities', 'classroom-activities'],
    categoryLabel: 'Student Activities',
    caption: "Math's Museum and National Mathematics Day exhibition in the school courtyard.",
    dateLabel: 'National Mathematics Day',
    src: SCHOOL_IMAGES.mathMuseum,
    alt: "Math's Museum and National Mathematics Day exhibition",
  },
  {
    id: 3,
    categories: ['sankranti', 'cultural-activities', 'teachers-staff'],
    categoryLabel: 'Sankranti',
    caption: 'Sankranti celebration with teachers and students in traditional attire around colourful rangoli.',
    dateLabel: 'Sankranti Celebration',
    src: SCHOOL_IMAGES.sankrantiRangoli,
    alt: 'Sankranti celebration with teachers and students in traditional attire',
  },
  {
    id: 4,
    categories: ['school-campus'],
    categoryLabel: 'School Campus',
    caption: 'Sri Vaishnavi High School two-story campus building and open playground in Magapet.',
    dateLabel: 'Campus Grounds',
    src: SCHOOL_IMAGES.campusBuilding,
    alt: 'Sri Vaishnavi High School campus building and playground',
  },
  {
    id: 5,
    categories: ['cultural-activities', 'other-celebrations'],
    categoryLabel: 'Cultural Activities',
    caption: 'Bathukamma floral arrangement celebration with students and staff in traditional dress.',
    dateLabel: 'Bathukamma Festival',
    src: SCHOOL_IMAGES.bathukammaFloral,
    alt: 'Bathukamma floral celebration at Sri Vaishnavi High School',
  },
  {
    id: 6,
    categories: ['classroom-activities'],
    categoryLabel: 'Classroom Activities',
    caption: 'Students focused on daily lessons in a bright, spacious classroom.',
    dateLabel: 'Daily Classroom Learning',
    src: SCHOOL_IMAGES.sunlitClassroom,
    alt: 'Students seated at desks studying in a sunlit classroom',
  },
  {
    id: 7,
    categories: ['student-activities', 'classroom-activities'],
    categoryLabel: 'Student Activities',
    caption: 'Students presenting handmade Mathematics Day charts and fraction models.',
    dateLabel: 'Mathematics Day Exhibition',
    src: SCHOOL_IMAGES.mathMuseum,
    alt: 'Students showcasing Mathematics Day charts and models',
  },
  {
    id: 8,
    categories: ['student-activities'],
    categoryLabel: 'Student Activities',
    caption: 'Students and teachers visiting the Tribal Museum I.T.D.A. Bhadrachalam on an educational excursion.',
    dateLabel: 'Educational Excursion',
    src: SCHOOL_IMAGES.tribalMuseum,
    alt: 'Students visiting Tribal Museum I.T.D.A. Bhadrachalam',
  },
  {
    id: 9,
    categories: ['management'],
    categoryLabel: 'Management',
    caption: 'Leadership portrait of Chairman R. Rajeshwar Rao and School Management R. Rajasree.',
    dateLabel: 'School Leadership',
    src: SCHOOL_IMAGES.leadershipPortrait,
    alt: 'R. Rajeshwar Rao and R. Rajasree at Sri Vaishnavi High School',
    objectPosition: 'top',
  },
  {
    id: 10,
    categories: ['classroom-activities', 'student-activities'],
    categoryLabel: 'Classroom Activities',
    caption: 'Student showcasing a handmade decorative floral craft created during a creative activity.',
    dateLabel: 'Creative Craft Activity',
    src: SCHOOL_IMAGES.floralCraftStudent,
    alt: 'Student holding handmade floral craft in school uniform',
  },
  {
    id: 11,
    categories: ['school-campus'],
    categoryLabel: 'School Campus',
    caption: 'Morning student assembly on the Sri Vaishnavi High School campus.',
    dateLabel: 'Morning Assembly',
    src: SCHOOL_IMAGES.heroAssembly,
    alt: 'Morning assembly in the school campus courtyard',
  },
  {
    id: 12,
    categories: ['management'],
    categoryLabel: 'Management',
    caption: 'Young students greeting Chairman R. Rajeshwar Rao with flowers.',
    dateLabel: 'Campus Moment',
    src: SCHOOL_IMAGES.flowersGreeting,
    alt: 'Young students with flowers alongside Chairman R. Rajeshwar Rao',
  },
  {
    id: 13,
    categories: ['teachers-staff', 'other-celebrations'],
    categoryLabel: 'Teachers and Staff',
    caption: 'Teachers and students gathered in the school courtyard for a campus celebration.',
    dateLabel: 'School Celebration',
    src: SCHOOL_IMAGES.courtyardCelebrationAlt,
    alt: 'School courtyard celebration with teachers and students',
  },
  {
    id: 14,
    categories: ['student-activities'],
    categoryLabel: 'Student Activities',
    caption: 'Students planting saplings together to care for greenery and nature.',
    dateLabel: 'Environmental Activity',
    src: SCHOOL_IMAGES.saplingPlantation,
    alt: 'Students planting saplings outdoors together',
  },
  {
    id: 15,
    categories: ['classroom-activities'],
    categoryLabel: 'Classroom Activities',
    caption: 'Students collaborating on hands-on classroom craft models.',
    dateLabel: 'Classroom Project',
    src: SCHOOL_IMAGES.classroomCraft,
    alt: 'Students working on hands-on classroom craft models',
  },
  {
    id: 16,
    categories: ['cultural-activities', 'other-celebrations'],
    categoryLabel: 'Other Celebrations',
    caption: 'Young students celebrating Raksha Bandhan together in the classroom.',
    dateLabel: 'Raksha Bandhan',
    src: SCHOOL_IMAGES.rakshaBandhan1,
    alt: 'Young students celebrating Raksha Bandhan in the classroom',
  },
  {
    id: 17,
    categories: ['independence-day', 'school-campus'],
    categoryLabel: 'Independence Day',
    caption: 'National day campus gathering with flag hoisting and school transport.',
    dateLabel: 'National Day',
    src: SCHOOL_IMAGES.nationalDayBus,
    alt: 'Campus national day celebration with flag and school bus',
  },
  {
    id: 18,
    categories: ['teachers-staff', 'cultural-activities'],
    categoryLabel: 'Teachers and Staff',
    caption: 'School staff celebrating Bathukamma together on campus.',
    dateLabel: 'Bathukamma Celebration',
    src: SCHOOL_IMAGES.bathukammaStaff,
    alt: 'Bathukamma cultural celebration with school staff',
    objectPosition: 'top',
  },
  {
    id: 19,
    categories: ['management', 'sankranti', 'other-celebrations'],
    categoryLabel: 'Management',
    caption: 'R. Rajasree and R. Rajeshwar Rao lighting the Bhogi bonfire with students in the school courtyard.',
    dateLabel: 'Sankranti & Bhogi',
    src: SCHOOL_IMAGES.bhogiBonfire,
    alt: 'R. Rajasree and R. Rajeshwar Rao with students in the courtyard',
    objectPosition: 'top',
  },
  {
    id: 20,
    categories: ['sports-games', 'student-activities', 'school-campus'],
    categoryLabel: 'Sports and Games',
    caption: 'Students participating in outdoor relay races and balloon games on the marked school playground.',
    dateLabel: 'Sports & Games',
    src: SCHOOL_IMAGES.sportsRelay,
    alt: 'Students enjoying outdoor sports and relay games on the school playground',
  },
  {
    id: 21,
    categories: ['classroom-activities', 'other-celebrations', 'cultural-activities'],
    categoryLabel: 'Classroom Activities',
    caption: 'Students celebrating Raksha Bandhan in the classroom with handmade rakhis, sweets, and festive chalkboard art.',
    dateLabel: 'Raksha Bandhan',
    src: SCHOOL_IMAGES.rakshaBandhan2,
    alt: 'Students celebrating Raksha Bandhan in the classroom',
  },
  {
    id: 22,
    categories: ['independence-day', 'republic-day', 'school-campus', 'student-activities'],
    categoryLabel: 'Independence Day',
    caption: 'Student march-past squad in crisp white uniforms and sashes lined up in the school courtyard.',
    dateLabel: 'National Day Parade',
    src: SCHOOL_IMAGES.marchPast,
    alt: 'Student parade formation in white uniforms in the school courtyard',
  },
  {
    id: 23,
    categories: ['cultural-activities', 'other-celebrations'],
    categoryLabel: 'Cultural Activities',
    caption: 'Students and teachers dressed in traditional festive attire carrying decorated cultural pots during school celebrations.',
    dateLabel: 'Cultural Celebration',
    src: SCHOOL_IMAGES.culturalActivities,
    alt: 'Students and teachers in traditional attire during cultural festival celebrations',
    objectPosition: 'top',
  },
  {
    id: 24,
    categories: ['sankranti', 'cultural-activities', 'management'],
    categoryLabel: 'Sankranti',
    caption: 'Pongal and Sankranti festivities on campus with colourful kites, traditional attire, and student blessings.',
    dateLabel: 'Pongal / Sankranti',
    src: SCHOOL_IMAGES.pongalKites,
    alt: 'Pongal and Sankranti celebration with management and students on campus',
    objectPosition: 'top',
  },
  {
    id: 25,
    categories: ['republic-day', 'management', 'cultural-activities'],
    categoryLabel: 'Republic Day',
    caption: 'Republic Day Celebrations stage with Chairman R. Rajeshwar Rao, faculty, and a student in patriotic attire.',
    dateLabel: 'Republic Day',
    src: SCHOOL_IMAGES.republicDayStage,
    alt: 'Republic Day Celebrations stage at Sri Vaishnavi High School',
    objectPosition: 'top',
  },
];

export const FEATURED_MOMENTS: {
  id: number;
  badge: string;
  title: string;
  description: string;
  categoryLabel: string;
  dateLabel: string;
  caption: string;
  src: string;
  alt: string;
}[] = [
  {
    id: 101,
    badge: 'Independence Day',
    title: 'Independence Day Flag Hoisting',
    description:
      'Students and teachers gathered in the courtyard for flag hoisting, patriotic costumes, and cultural tributes.',
    categoryLabel: 'Independence Day',
    dateLabel: 'Independence Day Celebration',
    caption:
      'Students dressed as national leaders and teachers gathering around the flagstaff during Independence Day.',
    src: SCHOOL_IMAGES.independenceDay,
    alt: 'Independence Day celebration in the Sri Vaishnavi High School courtyard',
  },
  {
    id: 102,
    badge: 'Academic Exhibition',
    title: "Math's Museum & Mathematics Day",
    description:
      'Young learners designed and presented visual charts on fractions, geometry, and arithmetic concepts in the campus courtyard.',
    categoryLabel: 'Student Activities',
    dateLabel: 'National Mathematics Day',
    caption:
      "Students showcasing handmade charts and models for National Mathematics Day at the Math's Museum.",
    src: SCHOOL_IMAGES.mathMuseum,
    alt: 'Students presenting Mathematics Day projects and charts',
  },
  {
    id: 103,
    badge: 'Sankranti',
    title: 'Sankranti Traditional Celebrations',
    description:
      'Students and teachers celebrated harvest traditions in festive attire alongside hand-drawn courtyard rangoli.',
    categoryLabel: 'Sankranti',
    dateLabel: 'Sankranti Celebration',
    caption:
      'Traditional Sankranti festivities with colourful rangoli designs, teachers, and students.',
    src: SCHOOL_IMAGES.sankrantiRangoli,
    alt: 'Sankranti festival celebration at Sri Vaishnavi High School',
  },
  {
    id: 104,
    badge: 'Educational Excursion',
    title: 'Tribal Museum Field Visit',
    description:
      'Guided outdoor learning visits that help students connect classroom lessons with regional history and heritage.',
    categoryLabel: 'Student Activities',
    dateLabel: 'Educational Excursion',
    caption:
      'Students and teachers exploring cultural heritage during an educational excursion to Tribal Museum I.T.D.A. Bhadrachalam.',
    src: SCHOOL_IMAGES.tribalMuseum,
    alt: 'Students on an educational excursion to Tribal Museum Bhadrachalam',
  },
];

export const CLASS_OPTIONS = [
  'Nursery',
  'LKG',
  'UKG',
  '1st Class',
  '2nd Class',
  '3rd Class',
  '4th Class',
  '5th Class',
  '6th Class',
  '7th Class',
  '8th Class',
];
