// ===============================
// Users Page - Fetch, Search, Filter, Sort
// ===============================

let allUsers = [];
let filteredUsers = [];

const fallbackUsers = [
    {
        id: 1,
        firstName: 'Kurosaki',
        lastName: 'Icihigo',
        email: 'kurosaki.icihigo@gmail.com',
        phone: '+1-555-0101',
        gender: 'male',
        image: 'https://imgs.search.brave.com/R2IrEs_94i9XOLwBoWePJKM24JPeyl6TT_c1Zsiv6G8/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93MC5w/ZWFrcHguY29tL3dh/bGxwYXBlci82NDYv/ODc3L0hELXdhbGxw/YXBlci1pY2hpZ28t/a3Vyb3Nha2ktYW5p/bWUtYmxlYWNoLWhv/bGxvdy1rdXJvc2Fr/aS1pY2hpZ28tc2hv/dW5lbi10aXRlLWt1/Ym8tdGh1bWJuYWls/LmpwZw',
        company: { name: 'Bleach' }
    },
    {
        id: 2,
        firstName: 'Naruto',
        lastName: 'Uzumaki',
        email: 'naruto.uzumaki@gmail.com',
        phone: '+1-555-0102',
        gender: 'male',
        image: 'https://imgs.search.brave.com/w1G6nq6jQ2jo1p2yyWpS1o-sWh7vxGCY8E_OqE8KQDs/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zMy56/ZXJvY2hhbi5uZXQv/MjQwLzE5LzE3LzM4/NjA4NjkuYXZpZg',
        company: { name: 'Blue Peak Studio' }
    },
    {
        id: 3,
        firstName: 'Son',
        lastName: 'Goku',
        email: 'son.goku@gmail.com',
        phone: '+1-555-0103',
        gender: 'male',
        image: 'https://imgs.search.brave.com/nIXPftNe671cYkp0u12dD1VsE9y6BaIy_FQa0djgq10/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93YWxs/cGFwZXJzLmNvbS9p/bWFnZXMvaGQvZmll/cnktc2FpeWFuLXNv/bi1nb2t1LWlwaG9u/ZS12aDZqajhmNGdz/M3R3YnA3LmpwZw',
        company: { name: 'Dragon Ball Z' }
    },
    {
        id: 4,
        firstName: 'Rintaro',
        lastName: 'Tsumugi',
        email: 'rintaro.tsumugi@gmail.com',
        phone: '+1-555-0104',
        gender: 'male',
        image: 'https://imgs.search.brave.com/0SvZKWBSklJr8ri7sBHrwsO_Uh4M1_IEOMi7Doa7_zU/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zdGF0/aWMud2lraWEubm9j/b29raWUubmV0L3Ro/ZS1uZXh1cy1zZXJp/ZXMvaW1hZ2VzLzgv/ODAvUmludGFyby5w/bmcvcmV2aXNpb24v/bGF0ZXN0L3NjYWxl/LXRvLXdpZHRoLWRv/d24vMjY4P2NiPTIw/MjQxMTA4MTUxOTEw',
        company: { name: 'Flower Fragrance' }
    },
    {
        id: 5,
        firstName: 'Sakura',
        lastName: 'Haruno',
        email: 'sakura.haruno@gmail.com',
        phone: '+1-555-0105',
        gender: 'female',
        image: 'https://imgs.search.brave.com/7pVV__5FdI7nDv7jPcbFpl3ifDSIht6KejeJyQZCP9o/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zMy56/ZXJvY2hhbi5uZXQv/MjQwLzMwLzM0LzM2/OTY3MzAuYXZpZg',
        company: { name: 'Leaf Village' }
    },
    {
        id: 6,
        firstName: 'Hinata',
        lastName: 'Hyuga',
        email: 'hinata.hyuga@gmail.com',
        phone: '+1-555-0106',
        gender: 'female',
        image: 'https://imgs.search.brave.com/6Xq7TFQjB_hM_4bMb-n-_1fgHc3FfHo5hO3lYX8iFt0/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzLzkzLzA3/LzhlLzkzMDc4ZTc2/NDZjMmZjZjg3MTlj/NDY3OWIxYWM5MzRk/LmpwZw',
        company: { name: 'Leaf Village' }
    },
    {
        id: 7,
        firstName: 'Monkey',
        lastName: 'D. Luffy',
        email: 'monkey.d.luffy@gmail.com',
        phone: '+1-555-0107',
        gender: 'male',
        image: 'https://imgs.search.brave.com/doT1-tdqvhp5tFO5_UzcmIVqh3OhPTUP4uNCxQPmD9k/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93YWxs/cGFwZXJjYXQuY29t/L3cvZnVsbC9mLzgv/Ny85Mjk5NzYtMzg0/MHgyMTYwLWRlc2t0/b3AtNGstbW9ua2V5/LWQtbHVmZnktd2Fs/bHBhcGVyLmpwZw',
        company: { name: 'Straw Hat Pirates' }
    },
    {
        id: 8,
        firstName: 'Roronoa',
        lastName: 'Zoro',
        email: 'roronoa.zoro@gmail.com',
        phone: '+1-555-0108',
        gender: 'male',
        image: 'https://imgs.search.brave.com/moQ6XJU0YIcQuy1bU8f338oq5U6wIHXqjz46q76Tk2s/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9wcmV2/aWV3LnJlZGQuaXQv/cm9yb25vYS16b3Jv/LWZyb20tb25lLXBp/ZWNlLXBvc3Rlci1j/cmVhdGVkLWJ5LW15/c2VsZi12MC1qcmRz/bzF6NXg1aGMxLnBu/Zz93aWR0aD02NDAm/Y3JvcD1zbWFydCZh/dXRvPXdlYnAmcz1i/YTNhOWUzZGM2YThl/NWNiODRhODJkMDI5/ZDUxODIxNzY1NTcy/ODhk',
        company: { name: 'Straw Hat Pirates' }
    },
    { 
        id: 9,
        firstName: 'Nami',
        lastName: 'Cat Burglar',
        email: 'nami.catburglar@gmail.com',
        phone: '+1-555-0109',
        gender: 'female',
        image: 'https://imgs.search.brave.com/FmGBPNZ4V6Wjmk9bB1h1StsvtqcFXuZIPEWZR1HrZLk/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzLzA3L2Uy/LzJiLzA3ZTIyYjUy/ZGFhODRkNWY1ZTg0/Mzk0NzQzMGJlYTVl/LmpwZw',
        company: { name: 'Straw Hat Pirates' }
    },
    {
        id: 10,
        firstName: 'Vinsmoke',
        lastName: 'Sanji',
        email: 'vinsmoke.sanji@gmail.com',
        phone: '+1-555-0110',
        gender: 'male',
        image: 'https://imgs.search.brave.com/lLVqmfsPH8opNtuX1fBjHI9jSAD-Hid8LrkhSqdsYzQ/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zMy56/ZXJvY2hhbi5uZXQv/MjQwLzA2LzQxLzMz/MzcwNTYuYXZpZg',
        company: { name: 'Straw Hat Pirates' }
    },
    {
        id: 11,
        firstName: 'Marin',
        lastName: 'Kitagawa',
        email: 'marin.kitagawa@gmail.com',
        phone: '+1-555-0111',
        gender: 'female',
        image: 'https://imgs.search.brave.com/exexasfDk6Ko686gEe_ua4DnqLtKQ8LJN5_KGE6IhPI/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pbWFn/ZXMtd2l4bXAtZWQz/MGE4NmI4YzRjYTg4/Nzc3MzU5NGMyLndp/eG1wLmNvbS9mL2Fj/MDNhMTdlLTU4OWQt/NGFjMS05NTJhLTQx/ODVkMTA3MDk5NC9k/ZXlmYTNnLWVhNTc2/YjgyLWFiZDctNDQx/YS04NjQzLTU0ODg1/YmEzYzM1ZC5wbmc_/dG9rZW49ZXlKMGVY/QWlPaUpLVjFRaUxD/SmhiR2NpT2lKSVV6/STFOaUo5LmV5Snpk/V0lpT2lKMWNtNDZZ/WEJ3T2pkbE1HUXhP/RGc1T0RJeU5qUXpO/ek5oTldZd1pEUXhO/V1ZoTUdReU5tVXdJ/aXdpYVhOeklqb2lk/WEp1T21Gd2NEbzNa/VEJrTVRnNE9UZ3lN/alkwTXpjellUVm1N/R1EwTVRWbFlUQmtN/alpsTUNJc0ltOWlh/aUk2VzF0N0luQmhk/R2dpT2lJdlppOWhZ/ekF6WVRFM1pTMDFP/RGxrTFRSaFl6RXRP/VFV5WVMwME1UZzFa/REV3TnpBNU9UUXZa/R1Y1Wm1Felp5MWxZ/VFUzTm1JNE1pMWhZ/bVEzTFRRME1XRXRP/RFkwTXkwMU5EZzRO/V0poTTJNek5XUXVj/RzVuSW4xZFhTd2lZ/WFZrSWpwYkluVnli/anB6WlhKMmFXTmxP/bVpwYkdVdVpHOTNi/bXh2WVdRaVhYMC5J/RGlBYS05dEduMk01/aEZCQlBsQ3A1OUhZ/d3AxUGJTTVhvSHhz/UnpyWVlv',
        company: { name: 'Fashion MMake' }
    },
    {
        id: 12,
        firstName: 'Miku',
        lastName: 'Nakano',
        email: 'miku.nakano@gmail.com',
        phone: '+1-555-0112',
        gender: 'female',
        image: 'https://imgs.search.brave.com/1pC1WbfNHtoaWAK4VYyi5Nh2PdVSjGoZeJ9weDjTzQU/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93YWxs/cGFwZXJjYXZlLmNv/bS93cC93cDUzMTU5/MzcuanBn',
        company: { name: 'Quiplets' }
    },
    {
        id: 13,
        firstName: 'Gojo',
        lastName: 'Satoru',
        email: 'gojo.satoru@gmail.com',
        phone: '+1-555-0113',
        gender: 'male',
        image: 'https://imgs.search.brave.com/WDKWGIJlL4fcJ1TnvfUADXmTdaj7Zz2Ox6IZTXTInvo/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9wbmdm/cmUuY29tL3dwLWNv/bnRlbnQvdXBsb2Fk/cy9zYXRvcnUtZ29q/by0xMi0zMDB4MjQw/LnBuZw',
        company: { name: 'Jujutsu Kaisen' }
    },
    {
        id: 14,
        firstName: 'Alya',
        lastName: 'Cimareva',
        email: 'alya.cimareva@gmail.com',
        phone: '+1-555-0114',
        gender: 'female',
        image: 'https://imgs.search.brave.com/j4oNjDCGVgXc9sFCqKaWy9jr4PVHivnEarR359eXIYE/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tLm1l/ZGlhLWFtYXpvbi5j/b20vaW1hZ2VzL0kv/OTFTSU9MRGluSEwu/anBn',
        company: { name: 'Sometimes Hide' }
    },
    {
        id: 15,
        firstName: 'Kaguya',
        lastName: 'Shinomiya',
        email: 'kaguya.shinomiya@gmail.com',
        phone: '+1-555-0115',
        gender: 'female',
        image: 'https://imgs.search.brave.com/6t5XwvTAdWz0vjQB_DE4w8eAG61iphiIZaNaZqC_1ko/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zMy56/ZXJvY2hhbi5uZXQv/MjQwLzQwLzE3LzI5/MjMzOTAuYXZpZg',
        company: { name: 'Love is War' }
    },
    {
        id: 16,
        firstName: 'Kaoruko',
        lastName: 'waguri',
        email: 'karoke.waguri@gmail.com',
        phone: '+1-555-0116',
        gender: 'female',
        image: 'https://imgs.search.brave.com/FunthCFL36AMVcbvE5TVTZZFj4AxRhmjLmnp_PQnSYs/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzLzJmLzE1/LzEyLzJmMTUxMjA1/NmM4YmViMDBjZGY3/Y2MzM2FmNTJjYTRl/LmpwZw',
        company: { name: 'Flower Fragrant' }
    },
    {
        id: 17,
        firstName: 'Mahiru',
        lastName: 'Shina',
        email: 'mahiru.shina@gmail.com',
        phone: '+1-555-0117',
        gender: 'female',
        image: 'https://imgs.search.brave.com/dTlZQuj5veFo3R6Ya9PIyxPz3adQVuV9eLMENCH7yD4/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zMy56/ZXJvY2hhbi5uZXQv/MjQwLzMwLzE0LzM2/NTgyMzAuYXZpZg',
        company: { name: 'Angel Next Door' }
    },
    {
        id: 18,
        firstName: 'Mai',
        lastName: 'Sakurajima',
        email: 'mai.sakurajima@gmail.com',
        phone: '+1-555-0118',
        gender: 'female',
        image: 'https://imgs.search.brave.com/FvXzqgMxcuWidfn-rFdqYeuOI_-a7E2kc6KYEvRZlqI/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzLzg3L2Q4/L2Y5Lzg3ZDhmOTVk/MTdlNDJhZTg1NjNl/ZjZkOWVlODg3NmJj/LmpwZw',
        company: { name: 'Bunny senpai' }
    },
    {
        id: 19,
        firstName: 'Yukino',
        lastName: 'Yukinoshita',
        email: 'yukino.yukinoshita@gmail.com',
        phone: '+1-555-0119',
        gender: 'female',
        image: 'https://imgs.search.brave.com/nWR-VjVbHLQagsTvL3QIfhIhVSum9Be7d9RMr4UMikM/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93YWxs/cGFwZXJhY2Nlc3Mu/Y29tL2Z1bGwvNDIy/NjY4OC5qcGc',
        company: { name: 'Oregairu' }
    },
    {
        id: 20,
        firstName: 'Miyamura',
        lastName: 'Izumi',
        email: 'miyamura.izumi@gmail.com',
        phone: '+1-555-0120',
        gender: 'male',
        image: 'https://imgs.search.brave.com/aCJqvUV1b4YkaJaPMW-JCkYNz4hGNiT72eVMaH8m0pU/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zMy56/ZXJvY2hhbi5uZXQv/MjQwLzE0LzI1LzMz/NzEyNjQuYXZpZg',
        company: { name: 'Horimiya' }
    },
    {
        id: 21,
        firstName: 'Hori',
        lastName: 'Kyoko',
        email: 'hori.kyoko@gmail.com',
        phone: '+1-555-0121',
        gender: 'female',
        image: 'https://imgs.search.brave.com/U1bNlIc-X8wDSKEUO_gzW2MgCVSyU8C7YIuFGk9Obr4/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zMy56/ZXJvY2hhbi5uZXQv/MjQwLzQzLzI0LzM5/NzYyNDMuYXZpZg',
        company: { name: 'Horimiya' }
    },
    {
        id: 22,
        firstName: 'Rukia',
        lastName: 'kuchiki',
        email: 'rukea.kuchiki@gmail.com',
        phone: '+1-555-0122',
        gender: 'female',
        image: 'https://imgs.search.brave.com/OnZlet0Ls5V9eurkCWbpP3cxfkccUZ7UDrzZQ6PZ2rA/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzL2MxL2Ji/L2ZmL2MxYmJmZjQy/NDZmMmM3MTcxODNj/MmM0M2MxNjJiOTI5/LmpwZw',
        company: { name: 'Bleach' }
    },
    {
        id: 23,
        firstName: 'Orihime',
        lastName: 'Inoue',
        email: 'orihime.inoue@gmail.com',
        phone: '+1-555-0123',
        gender: 'female',
        image: 'https://imgs.search.brave.com/dzqgOalXByeCZP4w2vJ6-8zjL6ZMhkzzRXcnIp81zRY/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93YWxs/cGFwZXJjYXZlLmNv/bS93cC93cDE1NDM2/Mjg1LmpwZw',
        company: { name: 'Bleach' }
    },
    {
        id: 24,
        firstName: 'Kisuke',
        lastName: 'Urahara',
        email: 'kisuke.urahara@gmail.com',
        phone: '+1-555-0124',
        gender: 'male',
        image: 'https://imgs.search.brave.com/VoGdEjLSAAdWo2AJpFJgxduTFKkbA1c7eIghQZypkUM/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzLzNiL2Nm/LzJmLzNiY2YyZmNk/NGViZDc4YjczZGE0/YzgwZDcyMjg1MjA1/LmpwZw',
        company: { name: 'Bleach' }
    },
    {
        id: 25,
        firstName: 'Hikigaya',
        lastName: 'Hachiman',
        email: 'hikigaya.hachiman@gmail.com',
        phone: '+1-555-0125',
        gender: 'male',
        image: 'https://imgs.search.brave.com/z3EGvWOdwO3quWlc6Hq1fU80Y6DUffn68LlaPXYMh_g/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zdGF0/aWMud2lraWEubm9j/b29raWUubmV0L3lh/aGFyaS9pbWFnZXMv/Yy9jNi9IYWNoaW1h/bl9Qb25rYW44X0ls/bHVzdHJhdGlvbl9I/US5qcGcvcmV2aXNp/b24vbGF0ZXN0L3Nj/YWxlLXRvLXdpZHRo/LWRvd24vMjQwP2Ni/PTIwMjAwNzE2MTcx/NjE3',
        company: { name: 'Oregairu' }
    },
    {
        id: 26,
        firstName: 'Shikamori',
        lastName: 'Umeda',
        email: 'shikamori.umeda@gmail.com',
        phone: '+1-555-0126',
        gender: 'female',
        image: 'https://imgs.search.brave.com/rU6K069jAILoODbaivcyJjK4ZeCFxFiyw16jpnp2tPE/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93MC5w/ZWFrcHguY29tL3dh/bGxwYXBlci8xNjUv/NDYxL0hELXdhbGxw/YXBlci1hbmltZS1z/aGlraW1vcmktcy1u/b3QtanVzdC1hLWN1/dGllLW1pY2Nob24t/c2hpa2ltb3JpLXRo/dW1ibmFpbC5qcGc',
        company: { name: 'Kodansha UA' }
    },
    {
        id: 27,
        firstName: 'Aizen',
        lastName: 'Sosuke',
        email: 'aizen.sosuke@gmail.com',
        phone: '+1-555-0127',
        gender: 'male',
        image: 'https://imgs.search.brave.com/bzgCO3HCk1EAzHsZNsLblJO8080nVs0xZH5Jj9LQSio/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzL2JhL2Ez/L2EwL2JhYTNhMGY4/NGI5YzE2ZDI0MGY4/MjYxYTZjMTZkMjEx/LmpwZw',
        company: { name: 'Bleach' }
    },
    {
        id: 28,
        firstName: 'Eren',
        lastName: 'Yeager',
        email: 'eren.yeager@gmail.com',
        phone: '+1-555-0128',
        gender: 'male',
        image: 'https://imgs.search.brave.com/kQ8t9GJHln8D8lPuksHqzxGUOGhOkxRsb5_BPs-vFGc/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93YWxs/cGFwZXJjYXZlLmNv/bS93cC93cDEzMDY3/Mjc3LmpwZw',
        company: { name: 'Titan UA' }
    }, 
    {
        id: 29,
        firstName: 'Chrollo',
        lastName: 'Lucifer',
        email: 'chrollo.lucifer@gmail.com',
        phone: '+1-555-0129',
        gender: 'male',
        image: 'https://imgs.search.brave.com/YpPKo3aWkR0fAes7wXzQ8zZhyDRLljlf-2YmxDOglIM/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93ZWdv/dHRoaXNjb3ZlcmVk/LmNvbS93cC1jb250/ZW50L3VwbG9hZHMv/MjAyMi8wOC9jaHJv/bGxvLWh1bnRlci14/LWh1bnRlci5qcGc',
        company: { name: 'HxH' }
    },
    {
        id: 30,
        firstName: 'Master',
        lastName: 'Quifrey',
        email: 'master.quifrey@gmail.com',
        phone: '+1-555-0130',
        gender: 'male',
        image: 'https://imgs.search.brave.com/j0kThcO5WOSMJUR4oSqZnyhTwHasuwCn5ETdhyzzlT0/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzLzg2L2Ux/LzQyLzg2ZTE0MmU1/NzgxNzZhZDU0N2Q0/Mjg0MWM1MThmNjIx/LmpwZw',
        company: { name: 'Witch Hat Atelier' }
    }
];

function getFallbackUser(userId, maxVisibleUsers) {
    const fallbackUser = fallbackUsers.find(item => item.id === userId);
    if (fallbackUser) {
        return fallbackUser;
    }

    // Edit this section to change users from ID 5 onward.
    if (userId >= 5 && userId <= maxVisibleUsers) {
        const suffix = String(userId);
        return {
            id: userId,
            firstName: 'User',
            lastName: suffix,
            email: `user${suffix}@example.com`,
            phone: `+1-555-${suffix.padStart(4, '0')}`,
            gender: userId % 2 === 0 ? 'female' : 'male',
            image: 'https://via.placeholder.com/120?text=User',
            company: { name: `Company ${suffix}` }
        };
    }

    return null;
}

function applyUserOverrides(users, maxVisibleUsers = users.length) {
    return users.map(user => {
        const fallbackUser = getFallbackUser(user.id, maxVisibleUsers);
        if (!fallbackUser) {
            return user;
        }

        return {
            ...user,
            firstName: fallbackUser.firstName,
            lastName: fallbackUser.lastName,
            email: fallbackUser.email,
            phone: fallbackUser.phone,
            gender: fallbackUser.gender,
            image: fallbackUser.image,
            company: fallbackUser.company
        };
    });
}

// Initialize common features
document.addEventListener('DOMContentLoaded', () => {
    initDarkMode();
    initHamburgerMenu();
    initBackToTop();
    fetchUsers();
    initControls();
});

// Fetch Users from API
async function fetchUsers() {
    const loadingEl = document.getElementById('loading');
    const errorEl = document.getElementById('error');
    const gridEl = document.getElementById('users-grid');
    
    try {
        loadingEl.style.display = 'flex';
        errorEl.style.display = 'none';
        gridEl.innerHTML = '';
        
        const response = await fetch('https://dummyjson.com/users');
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        const users = Array.isArray(data.users) ? data.users : [];
        const baseUsers = users.length > 0 ? users : fallbackUsers;
        const visibleUserCount = users.length > 0 ? users.length : fallbackUsers.length;
        allUsers = applyUserOverrides(baseUsers, visibleUserCount);
        filteredUsers = [...allUsers];
        
        loadingEl.style.display = 'none';
        displayUsers(filteredUsers);
    } catch (error) {
        allUsers = applyUserOverrides(fallbackUsers, fallbackUsers.length);
        filteredUsers = [...allUsers];
        loadingEl.style.display = 'none';
        errorEl.style.display = 'none';
        displayUsers(filteredUsers);
        console.error('Error fetching users:', error);
    }
}

// Display Users
function displayUsers(users) {
    const gridEl = document.getElementById('users-grid');
    const noDataEl = document.getElementById('no-data');
    
    if (users.length === 0) {
        gridEl.innerHTML = '';
        noDataEl.style.display = 'block';
        return;
    }
    
    noDataEl.style.display = 'none';
    
    gridEl.innerHTML = users.map(user => `
        <div class="data-card">
            <img 
                src="${user.image}" 
                alt="${user.firstName} ${user.lastName}" 
                class="user-card-image"
                onerror="this.src='https://via.placeholder.com/120?text=User'"
            >
            <h3 class="data-card-title">${user.firstName} ${user.lastName}</h3>
            <div class="data-card-info">
                <div class="info-row">
                    <span class="info-label">Email:</span>
                    <span class="info-value">${user.email}</span>
                </div>
                <div class="info-row">
                    <span class="info-label">Phone:</span>
                    <span class="info-value">${user.phone}</span>
                </div>
                <div class="info-row">
                    <span class="info-label">Gender:</span>
                    <span class="info-value">${user.gender}</span>
                </div>
                <div class="info-row">
                    <span class="info-label">Company:</span>
                    <span class="info-value">${user.company.name}</span>
                </div>
            </div>
        </div>
    `).join('');
}

// Initialize Controls (Search, Filter, Sort)
function initControls() {
    const searchInput = document.getElementById('user-search');
    const genderFilter = document.getElementById('gender-filter');
    const nameSort = document.getElementById('name-sort');
    
    searchInput.addEventListener('input', applyFilters);
    genderFilter.addEventListener('change', applyFilters);
    nameSort.addEventListener('change', applyFilters);
}

// Apply Filters and Sort
function applyFilters() {
    const searchTerm = document.getElementById('user-search').value.toLowerCase();
    const genderValue = document.getElementById('gender-filter').value;
    const sortValue = document.getElementById('name-sort').value;
    
    // Filter by search term
    filteredUsers = allUsers.filter(user => {
        const fullName = `${user.firstName} ${user.lastName}`.toLowerCase();
        return fullName.includes(searchTerm);
    });
    
    // Filter by gender
    if (genderValue !== 'all') {
        filteredUsers = filteredUsers.filter(user => 
            user.gender.toLowerCase() === genderValue.toLowerCase()
        );
    }
    
    // Sort by name
    if (sortValue === 'asc') {
        filteredUsers.sort((a, b) => {
            const nameA = `${a.firstName} ${a.lastName}`.toLowerCase();
            const nameB = `${b.firstName} ${b.lastName}`.toLowerCase();
            return nameA.localeCompare(nameB);
        });
    } else if (sortValue === 'desc') {
        filteredUsers.sort((a, b) => {
            const nameA = `${a.firstName} ${a.lastName}`.toLowerCase();
            const nameB = `${b.firstName} ${b.lastName}`.toLowerCase();
            return nameB.localeCompare(nameA);
        });
    }
    
    displayUsers(filteredUsers);
}

// Common Functions (copied for standalone functionality)
function initDarkMode() {
    const themeToggle = document.querySelector('.theme-toggle');
    const body = document.body;
    const currentTheme = localStorage.getItem('theme') || 'light';
    if (currentTheme === 'dark') body.classList.add('dark-mode');
    themeToggle.addEventListener('click', () => {
        body.classList.toggle('dark-mode');
        localStorage.setItem('theme', body.classList.contains('dark-mode') ? 'dark' : 'light');
    });
}

function initHamburgerMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
        hamburger.setAttribute('aria-expanded', hamburger.classList.contains('active'));
    });
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            hamburger.setAttribute('aria-expanded', 'false');
        });
    });
}

function initBackToTop() {
    const backToTopBtn = document.querySelector('.back-to-top');
    window.addEventListener('scroll', () => {
        backToTopBtn.classList.toggle('visible', window.pageYOffset > 300);
    });
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}