import * as y from 'yup';

const validationSchema = y.object({
    name : y.string().required('Required'),
    email : y.string().email('Invalid email format').required('Required'),
    channel : y.string().required('Required')
})

export default validationSchema;