function Header(){
   const role = '';
  return (
    <div>
        <h1>Welcome to My E-commerce Store</h1>
        <div>
            {( ()=>{
                if(role === 'admin') return <h1>Welcome, Admin!</h1>;
                if (role === 'user') return <h1>Welcome, User!</h1>;
                return <h1>Welcome, Guest!</h1>;
            })()}
        </div>
    </div>
  )
}

export default Header