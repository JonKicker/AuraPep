/**
 * EmailJS service and template IDs.
 * Create an "order_shipped" template in EmailJS with variables:
 * order_id, customer_name, customer_email, tracking_number, carrier, tracking_url, items, total
 */
export const EMAILJS_SERVICE_ID = 'service_evvz6xs';
export const EMAILJS_PUBLIC_KEY = 'I55J6InEyE7L6jBzD';
export const EMAILJS_TEMPLATE_ORDER_CONFIRM = 'template_dulf3qe';
/** Template for shipping confirmation. Create in EmailJS with variables above. */
export const EMAILJS_TEMPLATE_ORDER_SHIPPED =
  import.meta.env.VITE_EMAILJS_TEMPLATE_SHIPPED ?? 'template_order_shipped';
