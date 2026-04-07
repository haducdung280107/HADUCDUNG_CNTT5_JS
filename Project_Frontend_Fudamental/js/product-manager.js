const modal = document.getElementById('productModal');
const modalTitle = document.getElementById('modalTitle');
const btnSubmit = document.getElementById('btnSubmit');
const productForm = document.getElementById('productForm');
const btnCloseX = document.querySelector('.close-modal');
const btnCancel = document.querySelector('.btn-cancel');

//BẬT MODAL
document.querySelector('.add').onclick = () => {
    modalTitle.innerText = "Thêm mới sản phẩm";
    btnSubmit.innerText = "Thêm";
    productForm.reset(); 
    modal.style.display = 'flex';
};

function bindEditButtons() {
    const editBtns = document.querySelectorAll('.penciledit');
    
    editBtns.forEach((btn) => {
        btn.onclick = () => {
            modalTitle.innerText = "Cập nhật sản phẩm";
            btnSubmit.innerText = "Lưu";
            modal.style.display = 'flex';
        };
    });
}

bindEditButtons();
//TẮT MODAL
const hideModal = () => {
    modal.style.display = 'none';
};
btnCloseX.onclick = hideModal;
btnCancel.onclick = hideModal;
window.onclick = (e) => {
    if (e.target == modal) hideModal();
};

productForm.onsubmit = (e) => {
    e.preventDefault();
    console.log("Đã xử lý form!");
    hideModal();
};