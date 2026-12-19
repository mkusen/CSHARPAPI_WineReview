import { useEffect, useState } from "react";
import useLoading from "../../hooks/useLoading";
import ReviewerService from "../../services/ReviewerService";
import { Button, Card, Col, Container, Form, Pagination, Row, Stack } from "react-bootstrap";

export default function ReviewerGetAll() {

    const UpdateReviewer = (id) => window.location.href=`/updateReviewer?id=${id}`;

    const [reviewers, setReviewers] = useState();
    const { showLoading, hideLoading } = useLoading();
    const [page, setPage] = useState(1);
    const [condition, setCondition] = useState('');


    async function ReviewersGet() {  
        showLoading();
        const response = await ReviewerService.getPages(page, condition);
        hideLoading();
        if (response.error) {
            alert('Nije moguće dohvatiti podatke');
            return;
        }
        if (response.message.length == 0) {
            setPage(page - 1);
            return;
        }
        setReviewers(response.message);
        hideLoading();  
      
    }

    async function DeleteReviewer(id) {
       showLoading();
       const response =await ReviewerService.deleteReviewer(id);
       hideLoading();
       if(response.error){
        alert(response.message);
        return;
       }
       ReviewersGet();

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
      
      function Search(e) {
        if(e.nativeEvent.key == "Enter"){
            console.log('Enter')
            setPage(1);
            setCondition(e.nativeEvent.srcElement.value);
            setReviewers([]);
             
        }
    }

    useEffect(() => {
        showLoading();
        ReviewersGet();     
        hideLoading();
    }, [page, condition]);


    return (
        <>
            <Container fluid className="p-2 p-md-4">
                <h4 className="mb-4">Svi recenzenti</h4>
                
                <Row className="mb-4">
                    <Col xs={12} sm={8} md={6} lg={4} className="search-input-container">
                        <Form.Control
                           type='text'
                           name='searchbar'
                           placeholder='unosite slova za pretragu [Enter]' 
                           maxLength={255}
                           defaultValue='' 
                           onKeyUp={Search}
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
                        {reviewers && reviewers.map((r) => (
                            <Col key={r.id} xs={12} sm={6} lg={4} xl={3}>
                                <Card className="responsive-card h-100">
                                    <Card.Body className="d-flex flex-column">
                                        <Card.Title>{r.firstName} {r.lastName}</Card.Title>
                                        <Card.Subtitle className="mb-2 text-muted text-truncate">{r.email}</Card.Subtitle>
                                        <div className="button-group mt-auto">
                                            <Button variant="outline-light" size="sm" onClick={()=>UpdateReviewer(r.id)} className="flex-grow-1">Promijeni</Button>
                                            <Button variant="outline-danger" size="sm" onClick={()=>DeleteReviewer(r.id)} className="flex-grow-1">Obriši</Button>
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
    )

}