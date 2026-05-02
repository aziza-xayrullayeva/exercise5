const rasm = document.querySelector('img');

// Rasm manzilini o'zgartirish
rasm.setAttribute('src', 'yangi-rasm.jpg');

// Rasmga alternativ matn berish
rasm.setAttribute('alt', 'Tabiat manzarasi');

// Tugmani o'chirib qo'yish (disabled qilish)
const tugma = document.querySelector('button');
tugma.setAttribute('disabled', 'true');
