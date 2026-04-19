import { CourseValidationErrors, EmployeeCourseInput } from './types';

const phonePattern = /^[+()\-.\d\s]{6,20}$/;
const priorities = ['low', 'medium', 'high'];
const raceTypes = ['administrative', 'material'];

export const validateEmployeeCourseForm = (data: EmployeeCourseInput): CourseValidationErrors => {
  const errors: CourseValidationErrors = {};

  if (!data.name.trim()) {
    errors.name = 'Course name is required.';
  } else if (data.name.length > 255) {
    errors.name = 'Course name must be 255 characters or fewer.';
  }

  if (data.description.length > 3000) {
    errors.description = 'Description is too long.';
  }

  if (!data.start_address.trim()) {
    errors.start_address = 'Start address is required.';
  } else if (data.start_address.length > 1000) {
    errors.start_address = 'Start address must be 1000 characters or fewer.';
  }

  if (!data.destination_address.trim()) {
    errors.destination_address = 'Destination address is required.';
  } else if (data.destination_address.length > 1000) {
    errors.destination_address = 'Destination address must be 1000 characters or fewer.';
  }

  if (!priorities.includes(data.Priority)) {
    errors.Priority = 'Priority must be low, medium, or high.';
  }

  if (!raceTypes.includes(data.race_type_id)) {
    errors.race_type_id = 'Race type must be administrative or material.';
  }

  if (data.dimensions.trim() && data.dimensions.length > 30) {
    errors.dimensions = 'Dimensions must be 30 characters or fewer.';
  }

  if (data.attachment_url !== null && !(data.attachment_url instanceof File)) {
    errors.attachment_url = 'Attachment must be a valid file.';
  }

  if (!data.contact_phone_number.trim()) {
    errors.contact_phone_number = 'Contact phone number is required.';
  } else if (data.contact_phone_number.length > 20) {
    errors.contact_phone_number = 'Phone number must be 20 characters or fewer.';
  } else if (!phonePattern.test(data.contact_phone_number)) {
    errors.contact_phone_number = 'Phone number format is invalid.';
  }

  if (!data.contact_name.trim()) {
    errors.contact_name = 'Contact name is required.';
  } else if (data.contact_name.length > 255) {
    errors.contact_name = 'Contact name must be 255 characters or fewer.';
  }

  if (data.Estimated_weight && (!Number.isFinite(data.Estimated_weight) || data.Estimated_weight <= 0)) {
    errors.Estimated_weight = 'Estimated weight must be greater than 0.';
  }

  return errors;
};

