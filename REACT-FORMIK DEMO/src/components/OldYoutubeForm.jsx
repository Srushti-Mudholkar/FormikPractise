import React from 'react';
import { useFormik } from 'formik';
import validationSchema from './ValidatioSchema.jsx';

const initialValues = {
    name: 'srushti',
    email: '',
    channel: ''
}

const onSubmit =  (values) => {
      console.log('Form data', values)
}

const validate =  values => {
       // values.name values.email values.channel
       // errors.name errors.email errors.channel
       // errors.name = 'Thid field is required'
       let errors = {}

       if(!values.name){
        errors.name = 'Required'
       }

       if(!values.email){
        errors.email = 'Required'
       } else if(!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/i.test(values.email)){
        errors.email = 'Invalid email format'
       }

       if(!values.channel){
        errors.channel = 'Required'
       }

       return errors
    }

function OldYoutubeForm() {
 
  const formik = useFormik({
    initialValues ,
    onSubmit,
   // validate,
    validationSchema
  })

 // console.log('Form values', formik.values);
 //  console.log('Form errors', formik.errors);
    console.log('Visited Fields', formik.touched);

  return (
    <div>
        <form onSubmit={formik.handleSubmit}>
        <div className='form-control'> 
        <label htmlFor='name'>Name</label>
        <input 
          type='text' 
          id='name' 
          name='name' 
         // onBlur = {formik.handleBlur}
         // onChange={formik.handleChange} 
         // value={formik.values.name} 
          {...formik.getFieldProps('name')}
        />
        {formik.touched.name && formik.errors.name ? <div className='error'>{formik.errors.name}</div> : null}
        </div>

        <div className='form-control'>
        <label htmlFor='email'>E-mail</label>
        <input 
          type='email' 
          id='email' 
          name='email' 
        //  onBlur = {formik.handleBlur}
        //  onChange={formik.handleChange} 
        //  value={formik.values.email} 
          {...formik.getFieldProps('email')}
        />
        {formik.touched.email && formik.errors.email ? <div className='error'>{formik.errors.email}</div> : null}
        </div>

        <div className='form-control'>
        <label htmlFor='channel'>channel</label>
        <input 
          type='text' 
          id='channel' 
          name='channel' 
          // onBlur = {formik.handleBlur}
          // onChange={formik.handleChange} 
          // value={formik.values.channel} 
          {...formik.getFieldProps('channel')}
        />
         {formik.touched.channel && formik.errors.channel ? <div className='error'>{formik.errors.channel}</div> : null}
         </div>

        <button type='submit'>Submit</button>
        </form>
    </div>
  )
}

export default OldYoutubeForm;