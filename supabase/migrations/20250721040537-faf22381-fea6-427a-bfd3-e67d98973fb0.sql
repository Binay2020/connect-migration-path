-- Fix the handle_new_user function to properly reference the public schema for user_type
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $function$
BEGIN
  INSERT INTO public.profiles (user_id, user_type, display_name, organization_name, license_number)
  VALUES (
    NEW.id, 
    COALESCE((NEW.raw_user_meta_data ->> 'user_type')::public.user_type, 'individual'::public.user_type),
    NEW.raw_user_meta_data ->> 'display_name',
    NEW.raw_user_meta_data ->> 'organization_name',
    NEW.raw_user_meta_data ->> 'license_number'
  );
  RETURN NEW;
END;
$function$;