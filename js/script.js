const hamburgerBtn = document.getElementById('hamburgerBtn');
const headMenu = document.getElementById('header');
const orderBtn = document.querySelectorAll('#orderBtnPc, #orderBtnSp');
const orderForm = document.getElementById('order__form-wrap');
const closeBtn = document.getElementById('closeBtn');
const headerLink = document.querySelector('.header__list').querySelectorAll('a');

// ハンバーガーメニュー開閉処理
function hamburgerAnimation() {
  if (hamburgerBtn.classList.contains('is-active')) {
    hamburgerBtn.classList.remove('is-active');
    headMenu.classList.remove('is-active');
  } else {
    hamburgerBtn.classList.add('is-active');
    headMenu.classList.add('is-active');
  }
}

// ハンバーガーメニュー押下時の開閉処理
hamburgerBtn.addEventListener('click', hamburgerAnimation);

// ヘッダーメニュー押下した時の開閉処理
headerLink.forEach((link) => {
  link.addEventListener('click', hamburgerAnimation);
});


// オーダーフォーム表示処理
orderBtn.forEach((btn) => {
  btn.addEventListener('click', () => {
    if (!orderForm.classList.contains("is-active")) {
      orderForm.classList.add('is-active');
    }
  });
});

// オーダーフォーム非表示処理
closeBtn.addEventListener('click', () => {
  if (orderForm.classList.contains('is-active')) {
    orderForm.classList.remove('is-active');
  }
});
