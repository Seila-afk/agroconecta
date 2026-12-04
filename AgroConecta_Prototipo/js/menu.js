const menuBotao = document.querySelector('.menu-toggle');
const menuPrincipal = document.querySelector('#menu-principal');
menuBotao.addEventListener('click', () => {
 const aberto = menuBotao.getAttribute('aria-expanded') === 'true';
 menuBotao.setAttribute('aria-expanded', String(!aberto));
 menuPrincipal.classList.toggle('aberto', !aberto);
});
