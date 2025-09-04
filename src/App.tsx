import React from "react";
import style from './styles/App.module.css';

import archiveLogo from './assets/ARCHIVE_LOGO.png';
import logo1 from './assets/logo1.png';
import logo2 from './assets/logo2.png';
import logo3 from './assets/logo3.png';
import card1 from './assets/card1.png';
import card2 from './assets/card2.png';
import card3 from './assets/card3.png';
import card4 from './assets/card4.png';
import card5 from './assets/card5.png';
import card6 from './assets/card6.png';
import card7 from './assets/card7.png';
import card8 from './assets/card8.png';

const App: React.FC = () => {
  return (
    <div className={style.archiveRoot}>
      <header className={style.archiveHeader}>
        <img src={archiveLogo} alt="Archive Logo" />
        <nav className={style.headerRight}>
          <a href="#">고객센터</a>
          <a href="#">마이페이지</a>
          <a href="#">로그인</a>
        </nav>
      </header>

      <div className={style.topNav}>
        <div className={style.tabs}>
          <button className={`${style.tab} ${style.active}`}>추천</button>
        </div>

        <div className={style.topActions}>
          <a className={style.home}>HOME</a>
          <button className={style.icon}>🔍</button>
          <button className={style.icon}>❤</button>
          <button className={style.icon}>≡</button>
        </div>
      </div>
      <div className={style.hero}>
        <div className={style.heroIcons}>
          <div className={style.iconWrap}>
            <span className={style.tooltip}>사마리안퍼스 코리아</span>
            <img src={logo1} alt="logo1" />
          </div>
          <div className={style.iconWrap}>
            <span className={style.tooltip}>아름다운 재단</span>
            <img src={logo2} alt="logo2" />
          </div>
          <div className={style.iconWrap}>
            <span className={style.tooltip}>희망친구 기아대책</span>
            <img src={logo3} alt="logo3" />
          </div>
        </div>

        <div className={style.heroText}>
          <p className={style.lead}>믿을만한 기부를 할 수 있도록!</p>
          <h2 className={style.heroTitle}>아키브에 새로 등록된 단체🎉</h2>
          <button className={style.cta}>지금 보러가기 ›</button>
        </div>
      </div>

      <section className={style.cards}>
        <div className={style.card}>
          <img src={card1} alt="card1" />
          <div className={style.cardTitle}>지금 핫한🔥</div>
        </div>
        <div className={style.card}>
          <img src={card2} alt="card2" />
          <div className={style.cardTitle}>채러띵</div>
        </div>
        <div className={style.card}>
          <img src={card3} alt="card3" />
          <div className={style.cardTitle}>국내,외 기부하기</div>
        </div>
        <div className={style.card}>
          <img src={card4} alt="card4" />
          <div className={style.cardTitle}>단체 소식</div>
        </div>

        <div className={style.card}>
          <img src={card5} alt="card4" />
          <div className={style.cardTitle}>나의 기부 현황</div>
        </div>
        <div className={style.card}>
          <img src={card6} alt="card4" />
          <div className={style.cardTitle}>단체 목록</div>
        </div>
        <div className={style.card}>
          <img src={card7} alt="card4" />
          <div className={style.cardTitle}>맞춤 검색어</div>
        </div>
        <div className={`${style.card} ${style.more}`}>
          <img src={card8} alt="card4" />
          <div className={style.cardTitle}>더보기</div>
        </div>
      </section>

      <footer className={style.archiveFooter}>
        <p>© Archive - All rights reserved</p>
      </footer>
    </div>
  );
}

export default App;