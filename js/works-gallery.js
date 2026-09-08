const projects = {
  school: { title: '平塚市立神田中学校', category: 'EDUCATION / 学校施設', location: '神奈川県平塚市', image: 'assets/images/kanchu.jpg', caption: '学校施設 外観', number: '01' },
  commercial: { title: 'amyu 厚木', category: 'COMMERCIAL / 商業施設', location: '神奈川県厚木市', image: 'assets/images/amyu.jpeg', caption: '商業施設 外観', number: '02' },
  hospital: { title: '厚木市立病院', category: 'HEALTHCARE / 医療施設', location: '神奈川県厚木市', image: 'assets/images/hospital.jpg', caption: '医療施設 外観', number: '03' },
  factory: { title: '工場設備配管', category: 'INDUSTRIAL / 工場施設', location: '施工イメージ', image: 'assets/images/divider.png', caption: '工場設備 配管イメージ', number: '04' }
};
const key = new URLSearchParams(location.search).get('facility');
const project = projects[key] || projects.school;
document.title = `${project.title}｜施工実績｜株式会社ナカムラ`;
document.querySelector('#gallery-breadcrumb').textContent = project.title;
document.querySelector('#gallery-category').textContent = project.category;
document.querySelector('#gallery-title').textContent = project.title;
document.querySelector('#gallery-location').textContent = project.location;
document.querySelector('#gallery-number').textContent = project.number;
const galleryImage = document.querySelector('#gallery-image');
galleryImage.src = project.image;
galleryImage.alt = `${project.title}の施工実績写真`;
document.querySelector('#gallery-caption').textContent = project.caption;
