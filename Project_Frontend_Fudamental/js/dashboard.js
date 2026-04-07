const searchInput = document.getElementById('searchInput');
const tableBody = document.getElementById('list');
let editRowCode = null; 
let deleteCode = null;
let isAscending = true;
let currentpage = 1; 

//HÀM HỖ TRỢ LOCAL STORAGE
function getLocalCategories() {
    const data = localStorage.getItem('categories');
    return data ? JSON.parse(data) : [];
}

function saveLocalCategories(array) {
    localStorage.setItem('categories', JSON.stringify(array));
}

//HÀM VẼ BẢNG DỮ LIỆU
function renderTable(data = getLocalCategories()) {  
    tableBody.innerHTML = ""; 
    data.forEach(item => {
        const statusLabel = item.status === 'ACTIVE' ? '● Đang hoạt động' : '● Ngừng hoạt động';
        const statusClass = item.status === 'ACTIVE' ? 'st-active' : 'st-stop';

        const row = `<tr>
            <td>${item.category_code}</td>
            <td>${item.category_name}</td>
            <td><span class="${statusClass}">${statusLabel}</span></td> 
            <td class="action">
                <button class="trashdelete" onclick="prepareDelete('${item.category_code}')"><img src="../assets/icons/_Button base.png"></button>
                <button class="penciledit" onclick="editCate('${item.category_code}')"><img src="../assets/icons/_Button base2.png"></button>
            </td>
        </tr>`;
        
        tableBody.innerHTML += row;
    });
}

//1.HÀM ĐÓNG/MỞ MODAL
function toggleModal(modalId, isShow) {
    const modal = document.getElementById(modalId);
    if (isShow) modal.classList.remove('hide');
    else {
        modal.classList.add('hide');
        clearErrors();
    }
}

function clearErrors() {
    document.querySelectorAll('.invalid').forEach(input => input.classList.remove('invalid'));
    document.querySelectorAll('.error').forEach(err => err.style.display = 'none');
}

function showError(inputId, isError) {
    const inputElement = document.getElementById(inputId);
    const errorElement = inputElement.nextElementSibling; 
    if (isError) {
        inputElement.classList.add('invalid');
        if (errorElement) errorElement.style.display = 'block';
    } else {
        inputElement.classList.remove('invalid');
        if (errorElement) errorElement.style.display = 'none';
    }
}

//2.HÀM THÊM MỚI DANH MỤC
document.getElementById('addForm').onsubmit = function(e) {
    e.preventDefault(); 
    const code = document.getElementById('idInput').value.trim();
    const name = document.getElementById('nameInput').value.trim();
    const statusValue = document.querySelector('input[name="status"]:checked').value;
    const statusText = statusValue === 'active' ? 'ACTIVE' : 'INACTIVE';

    if (code === "" || name === "") {
        showError('idInput', code === "");
        showError('nameInput', name === "");
        return;
    }

    let categories = getLocalCategories();
    categories.push({
        id: categories.length > 0 ? categories[categories.length - 1].id + 1 : 1,
        category_code: code,
        category_name: name,
        image: "https://example.com/image.jpg",
        status: statusText, 
        created_at: new Date().toISOString()
    });
    
    saveLocalCategories(categories);
    renderTable(); 
    toggleModal('modal', false); 
    this.reset(); 
};

//3. HÀM CHỈNH SỬA DANH MỤC
function editCate(code){
    toggleModal('editModal', true);
    editRowCode = code; 
    let categories = getLocalCategories();
    let category = categories.find(item => item.category_code === code);
    
    if(category) {
        document.getElementById('editIdInput').value = category.category_code;
        document.getElementById('editNameInput').value = category.category_name;
    }
}

document.getElementById('editForm').onsubmit = function(e) {
    e.preventDefault();
    const newCode = document.getElementById('editIdInput').value.trim();
    const newName = document.getElementById('editNameInput').value.trim();
    const statusValue = document.querySelector('#editForm input[name="status"]:checked').value;

    let categories = getLocalCategories();
    let index = categories.findIndex(item => item.category_code === editRowCode);
    
    if (index !== -1) {
        categories[index].category_code = newCode;
        categories[index].category_name = newName;
        categories[index].status = (statusValue === 'active' ? 'ACTIVE' : 'INACTIVE');
        saveLocalCategories(categories);
    }

    renderTable(); 
    toggleModal('editModal', false);
};

//4. HÀM XOÁ DANH MỤC
function prepareDelete(code){
    deleteCode = code; 
    let categories = getLocalCategories();
    let category = categories.find(item => item.category_code === code);
    document.getElementById('deleteTargetName').innerText = category ? category.category_name : "";
    toggleModal('deleteModal', true);
}

document.getElementById('confirmDeleteBtn').onclick = function() {
    let categories = getLocalCategories();
    categories = categories.filter(item => item.category_code !== deleteCode);
    saveLocalCategories(categories);
    
    renderTable(); 
    toggleModal('deleteModal', false);
    showSuccessToast(); 
};

function showSuccessToast() {
    const toast = document.getElementById('successToast');
    if (toast) {
        toast.classList.remove('hide'); 
        setTimeout(() => toast.classList.add('hide'), 3000);
    }
}

//5. HÀM TÌM KIẾM
function handleSearch() {
    const searchTerm = searchInput.value.toLowerCase().trim();
    const allCategories = getLocalCategories();

    const filtered = allCategories.filter(item => {
        const nameMatch = item.category_name.toLowerCase().includes(searchTerm);
        const codeMatch = item.category_code.toLowerCase().includes(searchTerm);
        return nameMatch || codeMatch;
    });

    renderTable(filtered);
}

//6. HÀM LỌC TRẠNG THÁI 
function handleFilter() {
    currentpage = 1;
    const statusValue = document.getElementById('filterStatus').value;
    const allCategories = getLocalCategories();

    let filtered = allCategories;
    
    if (statusValue !== "all") {
        filtered = allCategories.filter(item => item.status === statusValue);
    }
    renderTable(filtered);
}

//7. HÀM SẮP XẾP THEO TÊN
function handleSort(key) {
    const allCategories = getLocalCategories();
    isAscending = !isAscending;
    allCategories.sort((a, b) => {
        let valA = a[key].toString().toLowerCase();
        let valB = b[key].toString().toLowerCase();
        if (isAscending) {
            return valA > valB ? 1 : -1;
        } else {
            return valA < valB ? 1 : -1;
        }
    });
    renderTable(allCategories);
}

//HÀM TỔNG HỢP
function initAllListeners() {
    //nút thêm mới mở modal
    document.querySelector('.add').onclick = () => toggleModal('modal', true);
    //nút đóng modal
    document.querySelectorAll('#closeBtn, #cancelBtn, #closeBtnEdit, #cancelBtnEdit, #cancelDeleteBtn').forEach(btn => {
        btn.onclick = () => {
            toggleModal('modal', false);
            toggleModal('editModal', false);
            toggleModal('deleteModal', false);
        };
    });
    //tìm kiếm
    if (searchInput) {
        searchInput.addEventListener('input', handleSearch);
    }
    //lọc trạng thái
    const filterStatus = document.getElementById('filterStatus');
    if (filterStatus) {
        filterStatus.addEventListener('change', handleFilter);
    }
    //sắp xếp
    const sortNameBtn = document.getElementById('sortName');
    if (sortNameBtn) {
        sortNameBtn.onclick = () => handleSort('category_name');
    }
}
renderTable();
initAllListeners(); 