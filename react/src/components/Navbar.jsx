import React, { useEffect, useState } from 'react';
import {useTranslation} from "react-i18next";
import { Link } from 'react-router-dom';

const NavBar = () => {
	const {t, i18n} = useTranslation('common');
	const [isChinese, setIsChinese] = useState(false);

	  const handleToggle = () => {
		setIsChinese(!isChinese);
		if (isChinese) i18n.changeLanguage('cn');
		else i18n.changeLanguage('en')
	};
  return (
    <header className="">
		<div className='navbar'>
			<div className="logo-div">
				<Link to="/">
					<span className='logo'>
						{t('title')}
					</span>
				</Link>
			</div>
			<div className="menu">
				<ul>
					<li>
						<Link to="/yi_jing">
							{t('yi_jing')}
						</Link>
					</li>
					<li>
						<Link to="/bazi">
							{t('bazi')}
						</Link>
					</li>
					<li>
						<Link to="/qimen">
							{t('qi_men')}
						</Link>
					</li>
					<li>
						<Link to="/calendar">
							{t('ze_ri')}
						</Link>
					</li>
					<li>
						<Link to="/fengshui">
							{t('feng_shui')}
						</Link>
					</li>
					{/* <li>
						<Link to="/article">
							{t('articles')}
						</Link>
					</li> */}
				</ul>
			</div>
			<div className="lang-div">
				<button className="toggle-button" onClick={handleToggle}>
					{isChinese ? "中" : "EN"}
				</button>
			</div>
		</div>
	</header>
  );
};

export default NavBar;