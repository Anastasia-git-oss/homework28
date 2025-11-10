import { useState } from 'react';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import { useFormik } from 'formik';
import * as Yup from 'yup';

const OrderSchema = Yup.object({
  fullname: Yup.string()
    .min(3, "Повне ім'я має бути більше 3-х букв ")
    .max(40, "Повне ім'я не може бути більше за 40 букв")
    .matches(/^[A-Za-zА-Яа-яЇї\s.]{3,40}$/, "Повне ім'я має містити тільки букви, пробіли і точки від 3 до 40 букв.")
    .required("Обов'язкове поле. Введіть П.І.Б."),
  email: Yup.string()
    .min(10, "Імейл має бути більше 10-ти символів ")
    .max(40, "Імейл не може бути більше за 40 символів")
    .matches(/^(https?:\/\/)?[a-zA-Z0-9-._]+@[a-zA-Z]+\.[a-z]{2,7}$/, "Імейл має виглядати так (http)/https://example.com або example.com")
    .required("Обов'язкове поле. Введіть імейл."),
  count: Yup.string()
    .min(1,"Замовити можна мінімум 1 товар")
    .max(10, "Замовити можна максимум 10 товарів")
    .matches(/^([1-9]|10)$/,"Введіть цифру від 1 до 10")
    .required("Обов'язкове поле. Виберіть кількість товарів.")
  ,
  comment: Yup.string()
    .matches(/^[a-zA-Zа-яА-Я0-9 .,]{2,300}$/, "Коментар може містити тільки букви, цифри , крапки та коми (не більше 300 символів)")
})


function App() {
  const formik = useFormik({
    initialValues: {
      fullname:'',
      email:'',
      city:'OD',
      postOffice:'1',
      payment:'',
      count:'',
      comment:'',
    },
    validationSchema: OrderSchema,
    onSubmit: (values, actions) => {
      console.log(values);
      actions.resetForm();
    }
  })

  return (
    <>
      <h2>Оформлення замовлення</h2>
      <form className='form' onSubmit={formik.handleSubmit}>
        <div className='mb-3'>

          <input className='form-control' 
            type="text" name='fullname' 
            value={formik.values.fullname}  
            placeholder='П.І.Б.' 
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
          />

          {formik.touched.fullname && formik.errors.fullname ? <div className='error'>{formik.errors.fullname}</div> : '' }
        </div>

        <div className='mb-3'>
          
          <input className='form-control' 
            type='email' name='email' 
            value={formik.values.email}  
            placeholder='Введіть пошту' 
            onChange={formik.handleChange} 
            onBlur={formik.handleBlur}
          />
          
          {formik.touched.email && formik.errors.email ? <div className='error'>{formik.errors.email}</div> : '' }
        </div>

        <div className='mb-3'>
          <label className='form-label'>Оберіть місто :</label>

          <select className='form-select' name="city" onChange={formik.handleChange}>
            <option value="OD">Одеса</option>
            <option value="KV">Київ</option>
            <option value="KH">Харків</option>
          </select>
        </div>

        <div className='mb-3'>
          <label className='form-label'>Відділення пошти :</label>

          <select className='form-select' name="postOffice" onChange={formik.handleChange}>
            <option value="1">Відділення №1</option>
            <option value="2">Відділення №2</option>
            <option value="3">Відділення №3</option>
          </select>
        </div>

        <div className='row radio-box'>
          <div className='col'>
            <label className='form-label'>Оплата на картку:</label>
            <input className='form-check-input radio' type="radio" name="payment" value="card" onChange={formik.handleChange} />
          </div>

          <div className='col'>
            <label className='form-label'>Накладений платіж:</label>
            <input className='form-check-input radio' type="radio" name="payment" value="overpayment" onChange={formik.handleChange} />
          </div>

        </div>

        <div className='mb-3 count-box'>
          <label className='form-label count-label'>Кількість товарів:</label>

          <input className='form-control count' 
            type="number" name="count" 
            min={1} max={10} 
            value={formik.values.count} 
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
          />

          {formik.touched.count && formik.errors.count ? <div className='error'>{formik.errors.count}</div> : '' }
        </div>

        <div className='mb-3'>

          <textarea className='form-control' name="comment" 
            value={formik.values.comment}
            placeholder='Коментар до замовлення..'  
            onChange={formik.handleChange} 
          />

          {formik.errors.comment ? <div className='error'>{formik.errors.comment}</div> : '' }
        </div>

        <div><button className='btn btn-outline-primary' type='submit'>Оформити замовлення</button></div>
      </form>
    </>
  )
}

export default App
