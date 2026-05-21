import React, { useEffect,useState, useMemo } from 'react';
import { useTable, useSortBy, useGlobalFilter, usePagination } from "react-table";
import { Link } from 'react-router-dom';
import {useTranslation} from "react-i18next";
import { t } from 'i18next';
import { axiosGet, axiosPost } from "../../shared/axios.js";
import { searchUrl } from "../../shared/route.js"

const guaList = {
	"乾":[1,1,1], 
	"兑":[0,1,1], 
	"离":[1,0,1], 
	"震":[0,0,1], 
	"巽":[1,1,0], 
	"坎":[0,1,0], 
	"艮":[1,0,0],
	"坤":[0,0,0], 
}



function Line(props) {
	var { array, moving } = props;
	if (parseInt(moving) != 0) moving = 6 - parseInt(moving);
	var lines = array.map((val, index) => {
		if(val === 1) {
			return (
				<div className="gua-line-wrapper">
					<div className="gua-line" style={{
						borderColor: `${index == moving ? "red" : "black"}`
					}}></div>
					<div className="gua-line" style={{
						borderColor: `${index == moving ? "red" : "black"}`
					}}></div>
					<div className="gua-line" style={{
						borderColor: `${index == moving ? "red" : "black"}`
					}}></div>
				</div>
			);
		} else {
			return (
				<div className="gua-line-wrapper">
					<div className="gua-line" style={{
						borderColor: `${index == moving ? "red" : "black"}`
					}}></div>
					<div className="gua-line none" style={{
						borderColor: `${index == moving ? "red" : "black"}`
					}}></div>
					<div className="gua-line" style={{
						borderColor: `${index == moving ? "red" : "black"}`
					}}></div>
				</div>
			);
		}
	});

	return <div className='lineDiv'>{lines}</div>;
}

const MobileSearch = () => {
	
	const {t} = useTranslation('common');
	const [topGua, setTopGua] = useState('');
	const [bottomGua, setBottomGua] = useState('');
	const [inputYaoMove, setYaoMove] = useState('');
	const [searchResult, setSearchResult] = useState(null);
	const [numResult, setNumResult] = useState(null);
	const [prefix, setPrefix] = useState('');
	const [totalChar, setTotalChar] = useState('');
	const [globalFilter, setGlobalFilter] = useState("");
	const [existNumberResult, setExistNumberResult] = useState("");
	const [error, setError] = useState(null);
	const [isLoading, setIsLoading] = useState(false);

	const translation = {
		"坤": t('kun'), 
		"乾": t('qian'), 
		"兑": t('dui'),
		"离": t('li'),
		"震": t('zhen'),
		"巽": t('xun'),
		"坎": t('kan'),
		"艮": t('gen'),
		"金": t('metal'),
		"木": t('wood'),
		"水": t('water'),
		"火": t('fire'),
		"土": t('earth')
	}

	useEffect(() => {
		if (!numResult) {
			setNumResult([]);
		}
	}, [numResult, []]);
	

	const columns = useMemo(
		() => [
		{
			Header: 'number',
			accessor: "number",
		},
		],
		[]
	);

	const tableData = useMemo(() => {
		if (numResult) {
			return numResult;
		}

		return [];
	}, [numResult, []]);
	
	
	 const {
		getTableProps,
   		getTableBodyProps,
		headerGroups,
		prepareRow,
		pageOptions,
		page,
		state: { pageIndex, pageSize },
		setPageSize,
		pageCount,
		gotoPage,
		canPreviousPage,
		canNextPage,
		nextPage,
		previousPage
	} = useTable(
		{
			columns,
			data: tableData,
			initialState: { pageIndex: 0, pageSize: 20 },
		},
		useGlobalFilter,
		useSortBy,
		usePagination
		
	);

	 const handlePageSizeChange = (e) => {
		setPageSize(Number(e.target.value));
	};

	 const handleGoToPage = (e) => {
		const pageNumber = e.target.value ? Number(e.target.value) - 1 : 0;
		gotoPage(pageNumber);
	};
	
	const pageNumbers = [...Array(pageCount).keys()].map((i) => i + 1);

	const handleSubmit = (event) => {
		event.preventDefault();

		setNumResult([]);
		setExistNumberResult([]);

		

		var totalLength = parseInt(prefix.length) + parseInt(totalChar);
		if (totalLength > 11) {
			 setError(t('error_max_length'));
		} 
		
		if (parseInt(prefix.length) == 0 && parseInt(totalChar) > 8) setError(t('error_max_length_without_prefix'))

		// TODO: study why line 139 may not be null
		
		if ((parseInt(prefix.length) > 0 && totalLength <= 11) || (parseInt(prefix.length) == 0 && parseInt(totalChar) <= 8)) {
			setError(null);

			if (topGua != '' && bottomGua != '' && inputYaoMove > 0 && inputYaoMove <= 6 && totalChar.length > 0) {
				console.log("search");				
				setIsLoading(true);
				
				axiosPost(searchUrl, {
					"topGua":topGua,
					"bottomGua":bottomGua,
					"inputYaoMove":inputYaoMove,
					"totalChar":totalChar,
					"prefix":prefix,
				}, (onSuccess) => {
					if (onSuccess && onSuccess['data'] && onSuccess['data']['SearchResult']) setSearchResult(onSuccess['data']['SearchResult']);
					if (onSuccess && onSuccess['data'] && onSuccess['data']['error']) setError(onSuccess['data']['error']);
					if (onSuccess && onSuccess['data'] && onSuccess['data']['NumResult']) {
						setNumResult(onSuccess['data']['NumResult']);	
						setExistNumberResult(onSuccess['data']['NumResult'])
					} 
					setIsLoading(false);
				},
				(onFail) => {

					console.log("search fail");
					console.log(onFail);
					setIsLoading(false);
				});
				
			} else setError(t('search_required'));

		} else setError(t('search_required'));
	};

	const handleTopGuaChange = (event) => {
		setTopGua(event.target.value);
	};

	const handleBottomGuaChange = (event) => {
		setBottomGua(event.target.value);
	};

	const handleYaoMoveChange = (event) => {
		setYaoMove(event.target.value);
	};

	const handlePrefixChange = (event) => {
		setPrefix(event.target.value);
	};

	const handleTotalCharChange = (event) => {
		setTotalChar(event.target.value);
	};

	const handleGlobalFilter = (event) => {
		setGlobalFilter(event.target.value);
		let filteredCombo = [];
		if (event.target.value >= 3 ) {
			existNumberResult.forEach((obj) => {
				if (obj.number.includes(event.target.value)) {
					filteredCombo.push(obj);
				}
			});
			if (filteredCombo.length == 0) {
				let text = t('error_result_not_found')
				filteredCombo.push({"number": text})
			} 
			
			setNumResult(filteredCombo);
		} else {
			setNumResult(existNumberResult);
		}
	};

	return (
		<div className="col-md-8">
			<div className="mobile-search-container">
				<h1>{t('select_gua')}</h1>
				<form onSubmit={handleSubmit} style={{ display: "inline-block" }}>
					<div>
						<label className='selectLabel'>
							{t('top_gua')}:
							<select value={topGua} onChange={handleTopGuaChange}>
								<option value="">{t('select_gua')}</option>
								{Object.keys(guaList).map((key) => (
								<option value={key} key={key}>
									{key}
								</option>
								))}
							</select>
						</label>
						<label className='selectLabel'>
							{t('bottom_gua')}:
							<select value={bottomGua} onChange={handleBottomGuaChange}>
								<option value="">{t('select_gua')}</option>
								{Object.keys(guaList).map((key) => (
								<option value={key} key={key}>
									{key}
								</option>
								))}
							</select>
						</label>
					</div>
					<div>
						<label>
							{t('moving_yao')} (1 - 6):
							<input className='number-input' type="number" min="1" max="6" value={inputYaoMove} onChange={handleYaoMoveChange}/>
						</label>
						<label>
							{t('prefix')}:
							<input className='number-input' type="number" maxLength="11" value={prefix} onChange={handlePrefixChange}/>
						</label>
						<label>
							{t('amount_of_number')}:
							<input className='number-input' type="number" maxLength="2" max="11" value={totalChar} onChange={handleTotalCharChange}/>
						</label>
					</div>
					
					<div className='text-center'>
						<Link to="/yi_jing">
							<button type="button" className='backButton'>{t('back_home')}</button>
						</Link>
						<button type="submit" className='cardButton'>{t('search')}</button>
					</div>
				</form>

				{searchResult && searchResult[0] && (
					<>
						<hr/>
						<div className="table-div">
							<table className="result-table">
								<thead>
									<tr>
										<th colSpan="4">{t('forecast_result')}</th>
									</tr>
								</thead>
								<tbody>
									<tr>
										<td className='sideTd'>{t('host')}</td>
										<td>{t('main_gua')}</td>
										<td>{t('progress_gua')}</td>
										<td>{t('result_gua')}</td>
									</tr>
									<tr>
										<td className='sideTd'> {searchResult[0]["动爻"] == 0 || searchResult[0]["动爻"] > 3? t('bottom_gua') : t('top_gua')}</td>
										<td><Line array={searchResult[0]["主卦"][1].concat(searchResult[0]["主卦"][3])} moving={searchResult[0]["动爻"]} /></td>
										<td><Line array={searchResult[0]["互卦"][1].concat(searchResult[0]["互卦"][3])} moving={searchResult[0]["动爻"]} /></td>
										<td><Line array={searchResult[0]["之卦"][1].concat(searchResult[0]["之卦"][3])} moving={searchResult[0]["动爻"]} /></td>
									</tr>
									<tr>
										<td className='sideTd'>{t('top_gua')}</td>
										<td>{t(searchResult[0]["主卦"][0])}</td>
										<td>{t(searchResult[0]["互卦"][0])}</td>
										<td>{t(searchResult[0]["之卦"][0])}</td>
									</tr>
									<tr>
										<td className='sideTd'>{t('bottom_gua')}</td>
										<td>{t(searchResult[0]["主卦"][2])}</td>
										<td>{t(searchResult[0]["互卦"][2])}</td>
										<td>{t(searchResult[0]["之卦"][2])}</td>
									</tr>
									<tr>
										<td className='sideTd'>{t('moving_yao')}: {searchResult[0]["动爻"]}</td>
										<td>{t(searchResult[0]["主卦"][4])}</td>
										<td>{t(searchResult[0]["互卦"][4])}</td>
										<td>{t(searchResult[0]["之卦"][4])}</td>
									</tr>
									
								</tbody>
							</table>
						</div>
					</>
				)}

				{error && (
					<div>
						<label className='fullWidth errorMessage'>{t(error)}</label>
					</div>
				)}

				{numResult && numResult[0] && (
					<>
						<hr/>
						<div className="table-div">
							<div className="m-t-20">
								<div>
									<input className='number-input' type="number" max="99" value={globalFilter} placeholder={t('number_filter_placeholder')} onChange={handleGlobalFilter}/>
								</div>
								<table {...getTableProps()}>
									<thead>
									{headerGroups.map((headerGroup) => (
										<tr {...headerGroup.getHeaderGroupProps()}>
										{headerGroup.headers.map((column) => (
											<th {...column.getHeaderProps(column.getSortByToggleProps())}>
											{t(column.render("Header"))}
											<span>
												{column.isSorted
												? column.isSortedDesc
													? " 🔽"
													: " 🔼"
												: ""}
											</span>
											</th>
										))}
										</tr>
									))}
									</thead>
									<tbody {...getTableBodyProps()}>
										{page.map((row, i) => {
											prepareRow(row);
											return (
											<tr {...row.getRowProps()}>
												{row.cells.map((cell) => (
													<td {...cell.getCellProps()}>{cell.render("Cell")}</td>
												))}
											</tr>
											);
										})}
									</tbody>
								</table>
								{/* <div className="m-t-20" style={{ display: 'flex', gap: '0.5rem', width: '100%', justifyContent: 'center' }}> */}
								<div className="m-t-20 text-center pagination-wrapper">
									<button onClick={() => gotoPage(0)} disabled={!canPreviousPage}>
										{'<<'}
									</button>
									<button onClick={() => previousPage()} disabled={!canPreviousPage}>
										{'<'}
									</button>
									{pageOptions.slice(pageIndex >= 4 ? pageIndex - 1 : 0, pageIndex + 4 > pageOptions.length ? pageOptions.length : pageIndex + 4).map((p) => (
										<button
										key={p}
										onClick={() => gotoPage(p)}
										style={{
											fontWeight: p === pageIndex ? "bold" : "normal",
										}}
										>
										{p + 1}
										</button>
									))}
									<button onClick={() => nextPage()} disabled={!canNextPage}>
										{'>'}
									</button>
									<button onClick={() => gotoPage(pageCount - 1)} disabled={!canNextPage}>
										{'>>'}
									</button>
								</div>
								<div class="m-t-10 text-center">
									<span>
										{t('page_of', {page : pageIndex + 1, total:pageOptions.length})}
									</span>
								</div>
							</div>
						</div>
					</>
				)}

				{isLoading && (
					<div className="loading-screen">
						<div className="loading-spinner"></div>
					</div>
				)}
			</div>
		</div>

		
	);
};

export default MobileSearch;