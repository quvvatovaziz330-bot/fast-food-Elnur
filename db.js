const products = [

    { id: 1, category: 'pizza', name: "Pepperoni", price: 65000, img: "https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=400&q=80" },
    { id: 2, category: 'pizza', name: "Margarita", price: 55000, img: "https://avatars.mds.yandex.net/i?id=c84f9d8e867786534b1579309a1239e6c5b384ca-5288127-images-thumbs&n=13" },
    { id: 3, category: 'pizza', name: "Go'shtli Max", price: 75000, img: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=400&q=80" },
    { id: 4, category: 'pizza', name: "Qo'ziqorinli", price: 60000, img: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?auto=format&fit=crop&w=400&q=80" },
    { id: 5, category: 'pizza', name: "To'rt fasl", price: 80000, img: "https://images.unsplash.com/photo-1541745537411-b8046dc6d66c?auto=format&fit=crop&w=400&q=80" },
    { id: 6, category: 'pizza', name: "BBQ Tovuqli", price: 70000, img: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=400&q=80" },

    { id: 8, category: 'burger', name: "Chizburger", price: 25000, img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=400&q=80" },
    { id: 9, category: 'burger', name: "Gamburger", price: 22000, img: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&w=400&q=80" },
    { id: 10, category: 'burger', name: "Double Cheese", price: 35000, img: "https://i.ytimg.com/vi/DYeQg7d7ZiU/hqdefault.jpg?sqp=-oaymwEmCOADEOgC8quKqQMa8AEB-AHOBYAClAOKAgwIABABGHIgSyglMA8=&amp;rs=AOn4CLDhRbxj6vuoAe_36V9nlqW20IpRJg" },
    { id: 11, category: 'burger', name: "Tovuqli Burger", price: 24000, img: "https://yandex-images.clstorage.net/oq5uh2149/57e5d2NUkt/iY24QBJqR2sotswCzyngkSuZDhAEL87cFg3aslv3dusGnem3QIz7ClYKC3Y4X856coCC03473c-ohliP-SsFfJyKrwxRKF02dP3bToMu6ZU00hNYBGjSjh0aweNStiiwWpS_jnz0iXg9IT0IGXXhNXHc0IYxccyGz-pJ1elyFw-olqdCGnoZbiCqpRXmMveENeMiIBdk8o8RDovReKVfqCnU6Klz3JtXEwQrGzlO3TRZ2tq1Cx7Uk8r3JOPaUAkFmauYWClRH1MHv5EdyS_DmRHVKRk2Zv2tDgefwHi8XpIz0_amT_SlTDQ2PC4OUMYLYcrYhxw53Kvm9x7J9mkHBpaDj2YIby12OZeJIcAm4Y405wccBU3ury8rhfR6sX2kJvf2m03zqmwAOhcUG2nnAmLZxK8jM_W2-P8F3-tQKTq5pYJgAngMRSmIhjHpL-CjA-4LOSVp5aU5AqjaZ6lpkwbI_aJk4apfMh0_Mihkxgh55P6HGx7zsd3GItbfYxw5sZumbAdJLm0Jv4cq3ALyjjzUFRE7Ud6RLiiL7lSCcLUS88OLSv2FcDYXHxcvddcJYMvXmSst3Z3z0Rvx-nkvJJSCi2ItWDliCaCAPv8X5oUE_jU0AGLAjiwagvFot2qGLd_GgEzyq1wWOB80C1vpHVLz_6EkCdC0wuI81Mx4BRu5nrhLKG8xRx2jlxXFINSnCtoIPT5PyYg7O4jDZbdFrTX9_51N-plNFCw5OTdV1Tt3-duyIRrJrMbYHP_sajUYmKivUwxXBmQVgYUjygDwhSL_ChwjS8aIDhGM9EmERbUV1925S8SpUBskJw8fVv0uWuv8tAMTzaTz0SfD9VUFJJa_plgqbiFWJrOsPvs_wbI33hYcPGLQmQ8MhvdGsHuxHeHYqUfPml8lLCAqGkjgH1Xw0bMrDMi14doQ0sRsFxWropxoGUE6dxySrjr-NMaSAfgxHgFz5o4JJqbmUYM" },
    { id: 12, category: 'burger', name: "Hot-Burger", price: 28000, img: "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&w=400&q=80" },
    { id: 13, category: 'burger', name: "Qirollik Burger", price: 45000, img: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&w=400&q=80" },
    { id: 14, category: 'burger', name: "Mini Burger", price: 15000, img: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?auto=format&fit=crop&w=400&q=80" },

    { id: 15, category: 'lavash', name: "Klassik Lavash", price: 28000, img: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=400&q=80" },
    { id: 16, category: 'lavash', name: "Pishloqli Lavash", price: 32000, img: "https://images.unsplash.com/photo-1562059390-a761a084768e?auto=format&fit=crop&w=400&q=80" },
    { id: 17, category: 'lavash', name: "Giga Lavash", price: 40000, img: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=400&q=80" },
    { id: 18, category: 'lavash', name: "Mini Lavash", price: 20000, img: "https://avatars.mds.yandex.net/get-eda/10503578/8fdd1c2814441750963d7172c811d0c5/M_height" },
    { id: 21, category: 'lavash', name: "Turkcha Lavash", price: 35000, img: "https://images.unsplash.com/photo-1512152272829-e3139592d56f?auto=format&fit=crop&w=400&q=80" },


    { id: 22, category: 'drink', name: "Coca-Cola 0.5L", price: 15000, img: "https://images.unsplash.com/photo-1554866585-cd94860890b7?auto=format&fit=crop&w=400&q=80" },
    { id: 23, category: 'drink', name: "Fanta 0.5L", price: 15000, img: "https://images.unsplash.com/photo-1624517452488-04869289c4ca?auto=format&fit=crop&w=400&q=80" },
    { id: 24, category: 'drink', name: "Pepsi 0.5L", price: 14000, img: "https://images.unsplash.com/photo-1581006852262-e4307cf6283a?auto=format&fit=crop&w=400&q=80" },
    { id: 25, category: 'drink', name: "Moxito", price: 18000, img: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=400&q=80" },
    { id: 26, category: 'drink', name: "Tabiiy Sharbat", price: 12000, img: "https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=400&q=80" },
    { id: 27, category: 'drink', name: "Kofe", price: 10000, img: "https://upload.wikimedia.org/wikipedia/commons/c/c9/Kofe.jpg" },
    { id: 28, category: 'drink', name: "Choy", price: 3000, img: "https://yt3.googleusercontent.com/ytc/AIdro_nVTdifNc9lf8H9jxlCXTfQRqptGlUAtQAZdsv9XgyLNQ=s900-c-k-c0x00ffffff-no-rj" },
];