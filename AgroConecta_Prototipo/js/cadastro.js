const form = document.getElementById('cadastro');
const retorno = document.getElementById('retorno');
function validar(campo) {
  if (campo.tagName === 'BUTTON') return;
  let erro = campo.required && !campo.value.trim() ? 'Preencha este campo.' : '';
  if (campo.id === 'telefone' && campo.value.trim() && !/^[0-9()+ .-]+$/.test(campo.value)) erro = 'Informe um telefone válido.';
  if (campo.id === 'telefone' && campo.value.trim() && ![10,11].includes(campo.value.replace(/\D/g,'').length)) erro = 'Informe o DDD e o telefone com 10 ou 11 dígitos.';
  campo.setCustomValidity(erro);
}
form.addEventListener('input', e => { validar(e.target); retorno.textContent = ''; });
form.addEventListener('submit', e => { e.preventDefault(); Array.from(form.elements).forEach(validar); if (!form.reportValidity()) return; retorno.textContent = 'Cadastro validado com sucesso! Nenhum dado foi armazenado.'; });
