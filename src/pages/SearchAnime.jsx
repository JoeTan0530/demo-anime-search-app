import React, {useState, useEffect} from "react";
import { Container, Row, Col, Button, Form } from "react-bootstrap";

// Import the FontAwesomeIcon component
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

// Import specific icons
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons';

import { apiCaller } from "../utils/general.js";

import AnimeList from './components/animeList.tsx';

const SearchAnime = () => {
	const [apiAnimeList, setApiAnimeList] = useState([]);

	useEffect(() => {
		getAnimeList();
	},[]);

	const getAnimeList = () => {
		let  getParams = {
			url: "https://api.jikan.moe/v4",
			urlParams: [
				"anime"
			]
		};

		apiCaller("GET", getParams, loadGetApi);
	}

	const loadGetApi = (data, message) => {
		if (data.status === 200 && data.data && data.data.data) {
			let tempNewList = [];

			let animeList = data.data.data;

			animeList.forEach((value, key) => {
				let imageUrl = value['images']['webp'] ? value['images']['webp'] : value['images']['jpg']; 
				let tempObj = {
					id: value['mal_id'],
					name: value['title'],
					rating: value['rating'],
					status: value['status'],
					imgUrl: imageUrl['image_url']
				};

				tempNewList.push(tempObj);
			});

			setApiAnimeList(tempNewList);
		} else {
			alert("API Error!");
		}
	}

	return (
		<Container fluid className="page-content-container">
			<Row className="justify-content-center align-items-center mx-0">
				<Col xs={12} md={8} lg={6}>
					<Row className="flex-column">
						<Col xs={12} className="mb-4">
							<form id="searchBarForm">
								<div className="search-bar-container">
									<input type="text" className="form-control" placeholder="Search anime name"/>
									<button type="button" className="searchbar-btn">
										<FontAwesomeIcon icon={faMagnifyingGlass} />
									</button>
								</div>
							</form>
						</Col>
						<Col xs={12}>
							<AnimeList itemList={apiAnimeList}/>
						</Col>
					</Row>
				</Col>
			</Row>
		</Container>
	);
}

 export default SearchAnime;