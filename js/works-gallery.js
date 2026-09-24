const projects = {
  detached: { title: '戸建住宅', category: 'RESIDENTIAL / 戸建て', location: '施工イメージ', image: 'assets/images/works-detached.png', caption: '戸建住宅 外観イメージ', number: '01' },
  housing: { title: '集合住宅', category: 'RESIDENTIAL / タワーマンション・アパート', location: '施工イメージ', image: 'assets/images/works-housing.png', caption: '集合住宅 外観イメージ', number: '02' },
  hospital: { title: '病院施設', category: 'HEALTHCARE / 病院', location: '神奈川県厚木市', image: 'assets/images/hospital.jpg', caption: '病院施設 外観', number: '03' },
  restaurant: { title: '飲食店舗', category: 'COMMERCIAL / 飲食店', location: '施工イメージ', image: 'assets/images/works-restaurant.png', caption: '飲食店舗 外観イメージ', number: '04' },
  senior: { title: '高齢者施設', category: 'WELFARE / 高齢者施設', location: '施工イメージ', image: 'assets/images/works-senior.png', caption: '高齢者施設 外観イメージ', number: '05' },
  nursery: { title: '保育施設', category: 'CHILDCARE / 保育施設', location: '施工イメージ', image: 'assets/images/works-nursery.png', caption: '保育施設 外観イメージ', number: '06' }
};
const key = new URLSearchParams(location.search).get('facility');
const project = projects[key] || projects.detached;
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
