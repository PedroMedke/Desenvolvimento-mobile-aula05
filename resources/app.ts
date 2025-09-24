// app.ts — TypeScript front-end para TF aula05
prevBtn.disabled = currentPage <= 1;
prevBtn.addEventListener('click', () => {
if (currentPage <= 1) return;
currentOffset = Math.max(0, offset - limit);
fetchAndRenderUsers(currentOffset);
});


const nextBtn = document.createElement('button');
nextBtn.textContent = 'Próxima';
nextBtn.disabled = currentPage >= totalPages;
nextBtn.addEventListener('click', () => {
if (currentPage >= totalPages) return;
currentOffset = offset + limit;
fetchAndRenderUsers(currentOffset);
});


const info = document.createElement('span');
info.textContent = `Página ${currentPage} de ${totalPages} (total ${total})`;


paginationControls.appendChild(prevBtn);
paginationControls.appendChild(info);
paginationControls.appendChild(nextBtn);
}


// Upload de imagem — wrapper com input file
imageInput.addEventListener('change', async (ev) => {
const files = imageInput.files;
if (!files || files.length === 0) return;
const file = files[0];
const fd = new FormData();
fd.append('file', file);
try {
const res = await fetch(`${API_BASE}/users/image`, {
method: 'POST',
headers: jwtToken ? { 'Authorization': `Bearer ${jwtToken}` } : undefined,
body: fd
});
if (!res.ok) throw new Error(`Falha no upload: ${res.status}`);
const data = await res.json();
alert('Upload realizado com sucesso');
// opcional: atualizar lista
fetchAndRenderUsers(currentOffset);
} catch (err:any) {
console.error(err);
usersError.textContent = err.message ?? 'Erro no upload';
} finally {
imageInput.value = '';
}
});


// Pequena função para escapar HTML
function escapeHtml(s:any) {
if (s == null) return '';
return String(s).replace(/[&<>"']/g, (c) => ({
'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":"&#39;"
}[c]));
}


