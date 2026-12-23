import { useEffect, useState } from "react";
import WineService from "../../services/WineService";
import { Button, Card, Col, Container, Form, Pagination, Row, Stack } from "react-bootstrap";
import useLoading from "../../hooks/useLoading";
import { getWineImageUrl } from "../../constants";
import noimage from '../../assets/noimage.png'; 

export default function WineGetAll() {

    const UpdateWine = (id) => window.location.href = `/updateWine?id=${id}`;

    const [wines, setWines] = useState();
    const { showLoading, hideLoading } = useLoading();
    const [page, setPage] = useState(1);
    const [condition, setCondition] = useState('');

    async function WinesGet() {
        showLoading();
        const response = await WineService.getPages(page, condition);
        hideLoading();
        if (response.error) {
            alert('Nije moguće dohvatiti podatke');
            return;
        }
        if (response.message.length == 0) {
            setPage(page - 1);
            return;
        }
        setWines(response.message);
        hideLoading();
    }

    async function DeleteWine(id) {
        showLoading();
        const response = await WineService.deleteWine(id);
        hideLoading();
        if (response.error) {
            alert(response.message);
            return;
        }
        WinesGet();
    }
    function changeCondition(e) {
        if (e.nativeEvent.key == "Enter") {
            setPage(1);
            setCondition(e.nativeEvent.srcElement.value);
        }
    }

    function nextPage() {
        setPage(page + 1);
    }

    function previousPage() {
        if (page == 1) {
            return;
        }
        setPage(page - 1);
    }

    function search(e) {
        if (e.nativeEvent.key == "Enter") {
            console.log('Enter')
            setPage(1);
            setCondition(e.nativeEvent.srcElement.value);
            setWines([]);

        }
    }

    function pics(w) {
        if (w && w.id) {
            return `${getWineImageUrl(w.id)}?${Date.now()}`;
        }

        return noimage;
    }


    useEffect(() => {
        WinesGet();
    }, [page, condition]);


    return (
        <>
            <Container fluid className="p-2 p-md-4">
                <h4 className="mb-4">Sva vina</h4>
                <Row className="mb-4">
                    <Col xs={12} sm={8} md={6} lg={4} className="search-input-container">
                        <Form.Control
                            type='text'
                            name='searchbar'
                            placeholder='pretraži [Enter]'
                            maxLength={255}
                            defaultValue=''
                            onKeyUp={search}
                        />
                    </Col>
                </Row>

                <div className="pagination-container">
                    <Pagination size="sm">
                        <Pagination.Prev onClick={previousPage} />
                        <Pagination.Item disabled>{page}</Pagination.Item>
                        <Pagination.Next onClick={nextPage} />
                    </Pagination>
                </div>

                <Stack gap={3}>
                    <Row className="g-3">
                        {wines && wines.map((w) => (
                            <Col key={w.id} xs={12} sm={6} lg={4} xl={3}>
                                <Card className="responsive-card h-100">
                                    <Card.Img
                                        variant="top"
                                        className="wine-card-image"
                                        src={pics(w)}
                                        onError={(event) => { event.currentTarget.src = noimage; }}
                                    />
                                    <Card.Body className="d-flex flex-column">
                                        <Card.Title>{w.maker}</Card.Title>
                                        <Card.Text className="card-text">
                                            {w.wineName} <br /> {"Berba " + w.yearOfHarvest}
                                            <br /> {"Cijena: " + w.price + " €"}
                                        </Card.Text>
                                        <div className="button-group mt-auto">
                                            <Button variant="outline-light" size="sm" onClick={() => UpdateWine(w.id)} className="flex-grow-1">Promijeni</Button>
                                            <Button variant="outline-danger" size="sm" onClick={() => DeleteWine(w.id)} className="flex-grow-1">Obriši</Button>
                                        </div>
                                    </Card.Body>
                                </Card>
                            </Col>
                        ))}
                    </Row>
                </Stack>

                <div className="pagination-container">
                    <Pagination size="sm">
                        <Pagination.Prev onClick={previousPage} />
                        <Pagination.Item disabled>{page}</Pagination.Item>
                        <Pagination.Next onClick={nextPage} />
                    </Pagination>
                </div>
            </Container>
        </>
    );
}