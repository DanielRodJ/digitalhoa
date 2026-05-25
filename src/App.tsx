import { open } from '@tauri-apps/plugin-dialog';

function App() {

  const selectFiles = async () => {
    console.log("CLICK FUNCIONA");

    try {
      const files = await open({
        multiple: true
      });

      console.log(files);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <main>
      <button onClick={selectFiles}>
        Seleccionar archivos
      </button>
    </main>
  );
}

export default App;