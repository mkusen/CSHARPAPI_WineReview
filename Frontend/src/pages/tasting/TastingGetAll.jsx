import { useEffect, useState } from "react";
import useLoading from "../../hooks/useLoading";
import TastingService from "../../services/TastingService";
import { Button, Card, Col, Container, Pagination, Row, Stack } from "react-bootstrap";


export default function TastingGetAll() {
    const [tastings, setTastings] = useState();
    const [page, setPage] = useState(1);
    const [condition, setCondition] = useState('');

    const { showLoading, hideLoading } = useLoading();

    const WineById = (id) => window.location.href = `/wineById?id=${id}`;
    const ReviewerById = (id) => window.location.href = `/reviewerById?id=${id}`;
    const EventPlaceById = (id) => window.location.href = `/eventplaceById?id=${id}`;
    const TastingGetById = (id) => window.location.href = `/tastingById?id=${id}`;


    async function TastingGetAll() {
        showLoading();
        const response = await TastingService.getPages(page, condition);
        hideLoading();
        if (response.error) {
            alert('Nije moguće dohvatiti podatke');
            return;
        }
        if (response.message.length == 0) {
            setPage(page - 1);
            return;
        }
        setTastings(response.message);
        hideLoading();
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
        if(page==1){
            return;
        }
        setPage(page - 1);
      }

      
    
    useEffect(() => {
        TastingGetAll();
    }, [page, condition]);


    return (
        <>
            <Container fluid className="p-2 p-md-4">
                <h4 className="mb-4 text-center">Sve recenzije</h4>

                <div className="pagination-container">
                    <Pagination size="sm">
                        <Pagination.Prev onClick={previousPage} />
                        <Pagination.Item disabled>{page}</Pagination.Item> 
                        <Pagination.Next onClick={nextPage} />
                    </Pagination>
                </div>

                <Stack gap={3}>
                    <Row className="g-3">
                        {tastings && tastings.map((t) => (
                            <Col key={t.id} xs={12} sm={6} lg={4} xl={3}>
                                <Card className="responsive-card h-100">
                                    <Card.Body className="d-flex flex-column">
                                        <div className="button-group mb-3">
                                            <Button variant="outline-light" size="sm" onClick={() => WineById(t.wineId)} className="flex-grow-1">{t.wineName}</Button>
                                        </div>
                                        
                                        <div className="button-group mb-3">
                                            <Button variant="outline-light" size="sm" onClick={() => EventPlaceById(t.eventId)} className="flex-grow-1">{t.eventName}</Button>
                                        </div>
                                        
                                        <div className="button-group mb-3">
                                            <Button variant="outline-light" size="sm" onClick={() => ReviewerById(t.reviewerId)} className="flex-grow-1">{t.reviewerName}</Button>
                                        </div>
                                        
                                        <Card.Text className="card-text">
                                            {t.review}
                                        </Card.Text>
                                        
                                        <Button variant="outline-light" type="submit" size="sm" className="mt-auto w-100"
                                            onClick={() => TastingGetById(t.id)}>
                                            Uredi recenziju
                                        </Button>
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
    )
}

