//리액트 부트스트랩->Components->Forms
//Col 레이아웃 디자인 xs={12} md={10} lg={9} xs={8}
import React, { useContext, useRef, useState } from 'react'
import { Row, Col, Form, InputGroup, Button } from 'react-bootstrap'
import '../Style08.css'
import { ModalContext } from '../context/ModalContext'

const initForm = {
    id: 'blue',
    pass: '1234',
    name: '홍길동',
    intro: '저는 초보 개발자입니다.'
}

const FormPage = () => {
    const [form, setForm] = useState(initForm);
    const { id, pass, name, intro } = form;
    const {setAlert, setConfirm} = useContext(ModalContext);
    const onSubmit = (e) => {
        e.preventDefault();
        if (id === '' || pass === '' || name === '') {
            setAlert({
                show:true,
                message:'아이디, 비밀번호, 이름을 반드시 입력하세요'
            });
            return;
        }
        // if (window.confirm('정말 가입하실래요?')) {
        //     console.log('가입성공', form);
        // }
        setConfirm({
            show:true,
            message:'정말 가입하실래요?',
            action:()=>{
                console.log('가입성공')
            }
        })
    }

    const onReset = (e) => {
        e.preventDefault();
        // if (window.confirm('정말 취소하실래요?')) {
        //     setForm(initForm);
        // }
        setConfirm({
            show:true,
            message:'정말 취소하실래요?',
            action:()=>{
                setForm(initForm);
            }
        })
    }



    const onChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        })
    }

    return (
        <div>
            <h1 className='text-center my-5'>회원가입</h1>
            <Row className='justify-content-center'>
                <Col xs={12} md={10} lg={9} xl={8}>
                    <Form className='px-3' onSubmit={onSubmit} onReset={onReset}>
                        <InputGroup className='mb-2'>
                            <InputGroup.Text>아이디</InputGroup.Text>
                            <Form.Control value={id} name='id'
                                onChange={onChange} />
                        </InputGroup>
                        <InputGroup className='mb-2'>
                            <InputGroup.Text>비밀번호</InputGroup.Text>
                            <Form.Control type='password' value={pass} name='pass'
                                onChange={onChange} />
                        </InputGroup>
                        <InputGroup className='mb-2'>
                            <InputGroup.Text>이름</InputGroup.Text>
                            <Form.Control value={name} name='name'
                                onChange={onChange} />
                        </InputGroup>
                        <Form.Control value={intro} name='intro'
                            onChange={onChange}
                            placeholder='자기소개 내용을 입력'
                            as='textarea' rows={5} />
                        <div className='text-center mt-3'>
                            <Button disabled={JSON.stringify(initForm) === JSON.stringify(form)}
                                type='submit' className='me-3 px-5'>가입</Button>
                            <Button disabled={JSON.stringify(initForm) === JSON.stringify(form)}
                                type='reset' className='me-3 px-5'>취소</Button>
                        </div>
                    </Form>
                </Col>
            </Row>
        </div>
    )
}
export default FormPage