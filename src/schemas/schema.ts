import * as Yup from 'yup';

export const ticketSchema = Yup.object({
  name: Yup.string().required('First name is required'),
  email: Yup.string().email('Invalid email').required('Email is required'),
  phone: Yup.string()
    .matches(
      /^[+]?[(]?[0-9]{3}[)]?[-\s.]?[0-9]{3}[-\s.]?[0-9]{4,6}$/,
      'Invalid phone number format',
    )
    .required('Phone number is required'),
  child: Yup.number().integer().required('Please enter child'),
  adult: Yup.number()
    .integer()
    .min(1, 'Atleast one adult must be there')
    .required('Please enter adult'),
  ticketdate: Yup.date()
    .required('Ticket date is required')
    .typeError('Invalid date'),
});

export const donationSchema = Yup.object({
  donationAmount: Yup.number()
    .min(1000, 'Minimum donation amount is Rs. 1000')
    .required('Please enter donation amount'),
  name: Yup.string().required('First name is required'),
  email: Yup.string().email('Invalid email').required('Email is required'),
  phone: Yup.string()
    .matches(
      /^[+]?[(]?[0-9]{3}[)]?[-\s.]?[0-9]{3}[-\s.]?[0-9]{4,6}$/,
      'Invalid phone number format',
    )
    .required('Phone number is required'),
  pan: Yup.string()
    .required('Please enter PAN number')
    .length(10, 'PAN must be exactly 10 characters'),
  aadhaar: Yup.string()
    .required('Please enter Aadhaar number')
    .matches(/^\d+$/, 'Aadhaar must contain only numbers')
    .length(12, 'Aadhaar must be exactly 12 digits long'),
  address: Yup.string().required('Please enter address'),
  pincode: Yup.string().required('Please enter pin code'),
  city: Yup.string().required('Please enter city'),
});

export const contactSchema = Yup.object({
  name: Yup.string().required('First name is required'),
  email: Yup.string().email('Invalid email').required('Email is required'),
  phone: Yup.string()
    .matches(
      /^[+]?[(]?[0-9]{3}[)]?[-\s.]?[0-9]{3}[-\s.]?[0-9]{4,6}$/,
      'Invalid phone number format',
    )
    .required('Phone number is required'),
  message: Yup.string(),
});
