-- Create the user_type enum that is missing
CREATE TYPE public.user_type AS ENUM ('individual', 'agency');

-- Update the handle_new_user function to properly cast the user_type
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $function$
BEGIN
  INSERT INTO public.profiles (user_id, user_type, display_name, organization_name, license_number)
  VALUES (
    NEW.id, 
    COALESCE((NEW.raw_user_meta_data ->> 'user_type')::user_type, 'individual'::user_type),
    NEW.raw_user_meta_data ->> 'display_name',
    NEW.raw_user_meta_data ->> 'organization_name',
    NEW.raw_user_meta_data ->> 'license_number'
  );
  RETURN NEW;
END;
$function$;

-- Create the trigger to call handle_new_user when a new user signs up
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();