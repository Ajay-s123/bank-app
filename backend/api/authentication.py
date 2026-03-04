from rest_framework_simplejwt.authentication import JWTAuthentication
from rest_framework.exceptions import AuthenticationFailed

class CustomJWTAuthentication(JWTAuthentication):
    def get_user(self, validated_token):
        try:
            user_id = validated_token.get('user_id')
            if user_id is None:
                raise AuthenticationFailed('Token contained no recognizable user identification')
            
            # Create a simple user object with the payload
            class SimpleUser:
                def __init__(self, user_id, token):
                    self.id = user_id
                    self.is_authenticated = True
                    self.is_active = True
                    self.payload = token
            
            return SimpleUser(user_id, validated_token)
        except Exception as e:
            raise AuthenticationFailed(f'User not found: {str(e)}')
