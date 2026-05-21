import React, { useEffect, useState } from "react";
import { Link } from 'react-router-dom';
import {useTranslation} from "react-i18next";
import { axiosGet } from "../../shared/axios.js";
import { baziLibUrl } from "../../shared/route.js";

const BaziLib = () => {
	const [articleList, setArticleList] = useState(null);
	const [isLoading, setLoading] = useState(true);
	const {t} = useTranslation(['bazi']);

    useEffect(() =>  {
        axiosGet(baziLibUrl, (onSuccess) => {
			
            if (onSuccess && onSuccess['data'] && onSuccess['data'][0]) setArticleList(onSuccess['data']);
            setLoading(false);
        },
        (onFail) => {
            console.log(onFail);
            setLoading(false);
        });
    }, []);
    

	if(isLoading) {
		return <div className="App">Loading...</div>;
	}

	return (
		<div className="col-md-8">
			<div className="article-container">
				<h2>{t('bazi_info')}</h2>
                {articleList.map(topic=>(
                    <div className="article-wrapper">
                        <div className="article-topic-wrapper row">
                            <div className="col-sm-12 article-topic-name">
                                <h3>{t(topic.title)}</h3>
                            </div>
                            <div className="col-md-6 article-topic-img">
                                <img src={topic.img} />
                            </div>
                            <div className="col-md-6 article-topic-desc">
                                <p dangerouslySetInnerHTML={{ __html: t(topic.short_description) }}></p>
                            </div>
                        </div>
                        <div className="article-listing row">
                            {topic.articles.map(post=>(
                                <div key={post.slug} className="col-lg-4 col-sm-6">
                                    <Link to={`/bazi/lib/${post.slug}`}>
                                        <div className="article-block">
                                            <div className="article-list-img-wrapper">
                                                <div className="hover-zoom-2 transition-035 list-img" style={{ 
                                                        backgroundImage: `url("${post.img}")` 
                                                    }}>
                                                </div>
                                            </div>
                                            <div className="article-list-content">
                                                <h4>{ t(post.title) }</h4>
                                                <p dangerouslySetInnerHTML={{ __html: t(post.short_description) }}></p>
                                            </div>
                                        </div>
                                    </Link>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
				<div className='m-t-20 text-center'>
					<Link to="/bazi">
						<button type="button" className='backButton'>{t('back')}</button>
					</Link>
				</div>
			</div>
		</div>
	);
}

export default BaziLib