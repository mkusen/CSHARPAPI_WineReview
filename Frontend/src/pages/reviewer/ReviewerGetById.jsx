import { useEffect, useState } from "react";
import ReviewerService from "../../services/ReviewerService";
import useLoading from "../../hooks/useLoading";
import { Button, Card, Col, Container, Row, Stack } from "react-bootstrap";


export default function ReviewerGetById() {

    const urlParams = new URLSearchParams(window.location.search);
    const id = urlParams.get('id');  

    const UpdateReviewer = (id) => window.location.href=`/updateReviewer?id=${id}`;
    
    const [reviewer, setReviewer] = useState({});
    const { showLoading, hideLoading } = useLoading();

    

    async function ReviewerById() {

        await ReviewerService.getReviewerById(id)
        .then((response)=>{
            console.log(response);
            console.log("id reviever " + id);
            setReviewer(response.message);
        })
        .catch((e)=>{console.log(e)});
        
    }

    async function DeleteReviewer(id) {
        showLoading();
        const response =await ReviewerService.deleteReviewer(id);
        hideLoading();
        if(response.error){
         alert(response.message);
         return;
        }     
 
     }

    useEffect(() => {
        showLoading();
        ReviewerById();
        hideLoading();
    }, []);


    return (
        <>
            <Container fluid className="p-2 p-md-4">
                <Stack gap={3}>
                    <Row className="justify-content-center">
                        <Col key={1} xs={12} sm={10} md={8} lg={6}>
                            <Card className="responsive-card h-100">
                                <Card.Body className="d-flex flex-column">
                                    <Card.Title>{reviewer.firstName} {reviewer.lastName}</Card.Title>
                                    <Card.Subtitle className="mb-2 text-muted text-truncate">{reviewer.email}</Card.Subtitle>
                                    <div className="button-group mt-auto">
                                        <Button variant="outline-light" size="sm" onClick={()=>UpdateReviewer(reviewer.id)} className="flex-grow-1">Promijeni</Button>
                                        <Button variant="outline-danger" size="sm" onClick={()=>DeleteReviewer(reviewer.id)} className="flex-grow-1">Obriši</Button>
                                    </div>
                                </Card.Body>
                            </Card>  
                        </Col>
                    </Row>
                </Stack>
            </Container>

        </>
    )


}